---
name: tidy
description: Analyze and organize Obsidian vault for consistent conventions.
hooks:
  PreToolUse:
    - matcher: "Write|Edit|NotebookEdit"
      hooks:
        - type: command
          command: node "${CLAUDE_PLUGIN_ROOT}/hooks/protect-guard.js"
---

# tidy

Don't write or change anything until I explicitly ask you to. First, explore the current vault's folder structure and contents, then let me know what you think of its conventions. Would you recommend reordering any files or organizing them differently by purpose, context, or long-term note-taking needs?

## Assessment Criteria

- Don't worry about git and other environment details, just focus on the fact that this is a vault for notes and how they are organized, what needs improvement to survive new incoming data for as long as possible.
- Don't bother with completeness aspect of you assessment and only pay attention to composition and restructuring of what is there. A split is possible, but not content change.
- Focus on how the notes are grouped, named, and organized within the vault. Pay attention to folder hierarchy, naming conventions, and logical grouping of related notes. Consider if any folders should be merged or further subdivided to improve clarity and maintainability.
- Pay attention to whether the current folder structure supports easy navigation and retrieval of notes, and suggest adjustments if necessary.
- Also, consider if the naming conventions for files and folders are consistent and intuitive, and recommend improvements if needed.

## Directions

Group by purpose (context) at the folder level, and use type as a property, not a folder.

**Why context beats type for folders**

- You open notes by context. When you're working on Maritime, you want its call notes, estimate and spec together. You rarely say "show me every meeting I've ever had" in a way a folder has to answer.
- Context decides what happens to a note. When a deal closes, you archive one folder. With type-based folders you'd have to find the Maritime pieces in five places.
- Type-based folders don't survive growth. meetings/ becomes a flat list of hundreds of files where the client is only in the filename. You end up re-creating the grouping through naming conventions.
- Permissions and privacy follow context too. Candidate data and client data need different handling, and that is easy with folders by purpose and hard with folders by type.
- Context folders have a natural end. When a deal closes, its whole folder (meetings included) archives as one unit. With type folders you'd have to pick through a shared meetings folder to archive one client.

**Rules of thumb**

1. Top level and second level: purpose (area, then client, person or project).
2. Inside a context: type subfolders only once there's enough volume (roughly more than 5 to 7 files).
3. Cross-context views (all meetings, all estimates): properties and queries, not extra folders.
4. Shared reference material that isn't tied to one context (the competency matrix, hiring kits, glossary) is the one place a type or topic grouping is right, because there is no owner to group under.

## Outputs

Finally, provide a summary of your assessment, highlighting the key areas where the vault's organization could be improved for better long-term maintainability and ease of use.