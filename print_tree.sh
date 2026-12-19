#!/bin/bash

function print_tree() {
    local prefix="$1"
    local path="$2"
    local script_name="print_tree.sh"
    local output_file="context.txt"
    
    for item in "$path"/*; do
        if [ "$(basename "$item")" = "$script_name" ] || [ "$(basename "$item")" = "$output_file" ]; then
            continue
        fi
        
        if [ -d "$item" ]; then
            echo "${prefix}$(basename "$item")/" >> "$output_file"
            print_tree "$prefix│   " "$item"
        elif [ -f "$item" ]; then
            echo "${prefix}$(basename "$item")" >> "$output_file"
            echo "------------------------" >> "$output_file"
            echo "Content of $(basename "$item"):" >> "$output_file"
            cat "$item" >> "$output_file"
            echo "------------------------" >> "$output_file"
            echo >> "$output_file"
        fi
    done
}

# Remove existing context.txt if it exists
rm -f context.txt

# Start the script from the current directory
print_tree "" "."

echo "Tree structure and file contents have been saved to context.txt"