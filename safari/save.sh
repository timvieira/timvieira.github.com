git config user.name "github-actions[bot]"; git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
git checkout -q --orphan "$1"; git rm -rq --cached .; git add -f safari/shots safari/report.txt; git commit -qm "Safari check of ${GITHUB_SHA::7}"; git push -qf origin "$1"
