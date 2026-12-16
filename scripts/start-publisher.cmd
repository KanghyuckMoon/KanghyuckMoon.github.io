@echo off
gh auth status --hostname github.com >nul 2>&1 || gh auth login --hostname github.com --web
if errorlevel 1 exit /b 1
echo Keep this window open while publishing on https://kanghyuckmoon.github.io/blog/
node "%~dp0publish.mjs"
