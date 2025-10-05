# Personal Management Codebase

This is the personal management codebase for **Alexander Girardet** - a centralized system for navigating and managing all aspects of life through code and automation.

## Overview

This repository serves as the primary interface for Alexander's personal knowledge management, task tracking, and life organization. It integrates with various MCP (Model Context Protocol) servers to provide seamless access to personal data and systems.

## Available MCPs

### Personal Todo Lists MCP
- **Purpose**: Access and manage personal todo lists across different life domains
- **Capabilities**: 
  - Read/write todo items
  - Organize by categories (work, personal, health, learning, etc.)
  - Set priorities and deadlines
  - Track completion status

### Knowledge Base MCP - Supermemory
- **Purpose**: Access Alexander's personal knowledge base
- **Capabilities**:
  - Search through accumulated knowledge
  - Retrieve specific notes or topics
  - Add new knowledge entries
  - Link related concepts

### Notion MCP - Journals
- **Purpose**: Access Alexander's personal notes
- **Capabilities**:
  - Go through his journals and notes
  - Identify his thoughts
- **How to Use**:
## Database Structure

• Database Name: 🗒️ All Notes
• Database ID: ea1c070976cc484485f11752bb93737c
• Data Source URL: collection:27070edf-6f57-43f9-b392-801617d95a20
• Daily Notes: Notes with Type: "Daily" property containing daily reflections, intentions, and planning

## Search Command Template

notionMCP_search(
  query="Type:Daily OR intentions daily routine",
  query_type="internal",
  data_source_url="collection:27070edf-6f57-43f9-b392-801617d95a20",
  filters={"created_date_range": {"start_date": "YYYY-MM-DD"}}
)

### Additional Personal MCPs
- **Calendar Integration**: Access to personal calendar and events
- **Habit Tracking**: Monitor daily/weekly habits and routines
- **Goal Management**: Track progress on long-term goals and objectives
- **Learning Management**: Access learning resources and track educational progress

## Usage Guidelines

When working in this codebase:

1. **Privacy First**: All personal data is private and should never be exposed
2. **Context Awareness**: Use available MCPs to understand current priorities and context
3. **Proactive Assistance**: Leverage the integrated systems to provide helpful suggestions
4. **Continuous Learning**: The system learns from interactions to provide better assistance

## Getting Started

To effectively use this personal management system:

1. Familiarize yourself with the available MCP endpoints
2. Understand the current organizational structure
3. Use the integrated tools to access personal context when needed
4. Maintain the privacy and security of all personal data

---

*This codebase is exclusively for Alexander Girardet's personal use and contains sensitive personal information that should remain private.*
