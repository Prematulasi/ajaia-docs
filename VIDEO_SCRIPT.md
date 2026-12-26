# Ajaia Docs: Walkthrough Script (3:03)

  ** Walkthrough video ** : https://drive.google.com/file/d/1iSqhUtjMCQfhWvt7fOKZCFP4X8t_2KU_/view?usp=sharing

## 0:00 – 0:24 | Introduction
Hello everyone, my name is Prema Tulasi, and welcome to my project demonstration. For this assessment, I developed Ajaia Docs, a lightweight collaborative document editor inspired by Google Docs. This is the main dashboard, where users can create documents and see their own and shared ones.

## 0:24 – 0:52 | Create and edit
Now I am creating a new document and giving it a title. I can type directly in the editor. It supports bold, italic, underline, headings and lists, which help organize content.

## 0:52 – 1:07 | Save and export
The document can be saved and reopened later. It also autosaves. I can export it as Markdown, or as a PDF through the print dialog.

## 1:07 – 1:19 | Sharing
The owner can share a document with another demo user, and can also remove that access.

## 1:19 – 1:43 | File import
I can also import a text, Markdown or Word file as a new document. Here, a Markdown file keeps its headings, bold text and lists.

## 1:43 – 1:59 | Switching users
I use mocked demo accounts to show sharing. Each user sees their own documents separately from documents shared with them.

## 1:59 – 2:23 | Backend
The front end uses plain HTML and JavaScript with the Quill editor. The backend uses Node.js and Express, with MongoDB for storage. The server checks access on each document request, only owners can share, and a version number prevents stale saves from overwriting newer work.

## 2:23 – 2:31 | Repository
This is my GitHub repository with the source code, tests and documentation.

## 2:31 – 3:03 | AI workflow and scope
I used Claude to generate code, draft documents, and help me fix a database login error and deploy. I asked for Word import, access removal and export after the first version. I verified the work with automated tests and by testing the main flows. To stay within the time limit, I left out real authentication, live co-editing and roles. Thank you for watching.
