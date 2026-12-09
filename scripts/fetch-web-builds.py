"""Stage Unity archives for the arcade and portfolio posts."""

from hashlib import sha256
from io import BytesIO
from pathlib import Path, PurePosixPath
from subprocess import run
from urllib.request import urlopen
from zipfile import ZipFile


BUILDS = {
    "bouncy-gum": (
        "BounceGum/28998563605c8540cb6b4a873cf201bba7c4f71a/exe/web5/web5.zip",
        "d39af7dc43bb52be6a544c11d4644a63489f8dcc62e991f4643c63a3fbce3ba9",
        1920, 1080,
    ),
    "galaga82": (
        "Galaga82project/78646731de2529f8a53f5ee4cbe47845b748bd3c/Galaga/exe/webgl3/webgl3.zip",
        "af6b9f5808c82a779df1ebfeef7f47c4e855db0977f78deb3c1a06580badf7a7",
        1200, 600,
    ),
    "ggmrestaurant": (
        "GGMrestaurant/69228de1d7c23c27baa34317a121c3f7e0c9e1b1/APItest/exe/exe.zip",
        "6385986f43ceb71a0db056363a852b1dda1d8a835e2da03241cd62f9cb7144bb",
        1920, 1080,
    ),
}
BASE = "https://raw.githubusercontent.com/KanghyuckMoon/"
ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public" / "web-builds"
LOCAL_BUILDS = {
    "epid-spine-optimization": (
        ROOT / "build-archives" / "Build0.zip",
        "8be97037f5b506432864aa4afddcf4e2af745a51dd7b6a99cdeaab945cd8fa54",
        960, 600,
    ),
    "epid-spine-graphics": (
        ROOT / "build-archives" / "BuildPo1.zip",
        "7085d152b10cf2eb563b8966a32f4ea9bb0da7267099c20a7a81a4cff368509c",
        960, 600,
    ),
}


def stage(slug, source, checksum, width, height):
    output = OUTPUT / slug
    ready = output / ".complete"
    if ready.is_file() and ready.read_text() == checksum:
        return

    if isinstance(source, Path):
        archive = source.read_bytes()
    else:
        with urlopen(BASE + source, timeout=60) as response:
            archive = response.read()
    if sha256(archive).hexdigest() != checksum:
        raise ValueError(f"Published archive checksum mismatch: {slug}")

    uncompressed = {}
    with ZipFile(BytesIO(archive)) as package:
        for entry in package.infolist():
            path = PurePosixPath(entry.filename)
            if path.is_absolute() or ".." in path.parts or "\\" in entry.filename or ":" in entry.filename:
                raise ValueError(f"Invalid archive path: {entry.filename}")
            if not entry.is_dir():
                target = output.joinpath(*path.parts)
                target.parent.mkdir(parents=True, exist_ok=True)
                data = package.read(entry)
                if path.suffix == ".br":
                    # Pages does not set a Brotli header for Unity's .br URLs.
                    data = run(
                        ["node", "-e", "const fs = require('node:fs'); process.stdout.write(require('node:zlib').brotliDecompressSync(fs.readFileSync(0)));"],
                        input=data,
                        stdout=-1,
                        check=True,
                    ).stdout
                    uncompressed[path.name] = path.stem
                    target = target.with_suffix("")
                target.write_bytes(data)

    index = output / "index.html"
    html = index.read_text(encoding="utf-8-sig").replace("</head>", f"""
      <style>
        html, body {{ width: 100%; height: 100%; margin: 0; background: #070b10; overflow: hidden; }}
        #unity-container {{ position: relative; top: auto; left: auto; transform: none; width: 100%; height: 100%; display: grid; place-items: center; }}
        #unity-canvas {{ width: min(100vw, calc(100vh * {width} / {height})) !important;
                        height: min(100vh, calc(100vw * {height} / {width})) !important; }}
        #unity-footer {{ display: none; }}
      </style>
    </head>""")
    for compressed_name, unpacked_name in uncompressed.items():
        html = html.replace(f'/{compressed_name}"', f'/{unpacked_name}"')
    index.write_text(html, encoding="utf-8")
    ready.write_text(checksum)
    print(f"Staged {slug}")


if __name__ == "__main__":
    for name, spec in {**BUILDS, **LOCAL_BUILDS}.items():
        stage(name, *spec)
