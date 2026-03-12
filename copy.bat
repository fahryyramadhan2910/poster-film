@echo off
set DEST=d:\film\images
mkdir "%DEST%" 2>nul
copy "C:\Users\NITRO V15\.gemini\antigravity\brain\69aa5e02-a569-48af-b856-ef500facef17\action_movie_poster_*.png" "%DEST%\action.png" /Y
copy "C:\Users\NITRO V15\.gemini\antigravity\brain\69aa5e02-a569-48af-b856-ef500facef17\scifi_movie_poster_*.png" "%DEST%\scifi.png" /Y
copy "C:\Users\NITRO V15\.gemini\antigravity\brain\69aa5e02-a569-48af-b856-ef500facef17\horror_movie_poster_*.png" "%DEST%\horror.png" /Y
copy "C:\Users\NITRO V15\.gemini\antigravity\brain\69aa5e02-a569-48af-b856-ef500facef17\romance_movie_poster_*.png" "%DEST%\romance.png" /Y
