#!/bin/sh
# Build the Claude plugin directory copy of this repository in $1.
# The directory only takes Markdown, text, JSON, YAML and images from
# unverified organizations, so the copy holds the plugin and nothing else.
set -eu
out=$1
repo=https://github.com/zyx1121/i-have-dyslexia/blob/main
mkdir -p "$out/.claude-plugin" "$out/skills/i-have-dyslexia"
cp .claude-plugin/plugin.json .claude-plugin/icon.png "$out/.claude-plugin/"
cp skills/i-have-dyslexia/SKILL.md "$out/skills/i-have-dyslexia/"
cp LICENSE "$out/"
# Relative links point at files the copy leaves out: send them to main.
sed -E "s#\]\(([A-Za-z][^):]*)\)#](${repo}/\1)#g" README.md > "$out/README.md"
