@echo off
setlocal
if exist "%~dp0.runtime\node\node.exe" set "PATH=%~dp0.runtime\node;%PATH%"

node.exe --version >nul 2>&1
if errorlevel 1 goto missing_node
call npm.cmd --version >nul 2>&1
if errorlevel 1 goto missing_node

if not exist "%~dp0banking-mysql-server\node_modules\sqlite3\package.json" goto missing_packages
if not exist "%~dp0account-overview\node_modules\.bin\react-scripts.cmd" goto missing_packages

curl.exe --fail --silent --max-time 2 http://localhost:3333/api/transactions >nul 2>&1
if not errorlevel 1 goto frontend
start "Banking API" /D "%~dp0banking-mysql-server" cmd.exe /d /k npm.cmd start
for /l %%I in (1,1,30) do (
    curl.exe --fail --silent --max-time 1 http://localhost:3333/api/transactions >nul 2>&1
    if not errorlevel 1 goto frontend
    if %%I lss 30 >nul ping.exe -n 2 127.0.0.1
)
echo The banking API did not respond. Check the Banking API window for details.
goto failed

:frontend
pushd "%~dp0account-overview"
call npm.cmd start
set "APP_EXIT=%ERRORLEVEL%"
popd
if "%APP_EXIT%"=="0" exit /b 0
goto failed

:missing_node
echo Node.js and npm are required to start the app.
goto failed

:missing_packages
echo Run npm ci in both banking-mysql-server and account-overview first.

:failed
pause
exit /b 1
