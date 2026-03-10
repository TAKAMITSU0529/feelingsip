#!/bin/bash
set -e

REPO="TAKAMITSU0529/feelings"

update_file() {
    local filepath="$1"
    local message="$2"
    
    echo "Updating $filepath..."
    
    # Get current SHA
    local sha=$(gh api "repos/$REPO/contents/$filepath" --jq '.sha' 2>/dev/null || echo "")
    
    # Base64 encode the content
    local content=$(base64 -w 0 < "$filepath")
    
    if [ -n "$sha" ]; then
        # Update existing file
        gh api --method PUT "repos/$REPO/contents/$filepath" \
            -f message="$message" \
            -f content="$content" \
            -f sha="$sha" \
            --jq '.content.sha' 2>&1
    else
        # Create new file
        gh api --method PUT "repos/$REPO/contents/$filepath" \
            -f message="$message" \
            -f content="$content" \
            --jq '.content.sha' 2>&1
    fi
    
    echo "  Done: $filepath"
}

delete_file() {
    local filepath="$1"
    local message="$2"
    
    echo "Deleting $filepath..."
    
    local sha=$(gh api "repos/$REPO/contents/$filepath" --jq '.sha' 2>/dev/null || echo "")
    
    if [ -n "$sha" ]; then
        gh api --method DELETE "repos/$REPO/contents/$filepath" \
            -f message="$message" \
            -f sha="$sha" \
            --jq '.commit.sha' 2>&1
        echo "  Deleted: $filepath"
    else
        echo "  Not found, skipping: $filepath"
    fi
}

cd /home/ubuntu/feelings

# Delete old CSS files
delete_file "css/what_problem.css" "Remove old CSS file"
delete_file "css/work_solution_service.css" "Remove old CSS file"
delete_file "css/sections_rest.css" "Remove old CSS file"

# Update main files
update_file "index.html" "Redesign: Premium HTML structure with animations"
update_file "css/style.css" "Redesign: Unified premium CSS design system"
update_file "js/main.js" "Redesign: Premium interactions and animations"

echo ""
echo "All files updated successfully!"
