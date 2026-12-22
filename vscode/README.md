# Pepys Transcribe for VS Code

Stop scrubbing through a recording to find one sentence. This extension adds the [Pepys Transcribe](https://pepys.co) MCP server to VS Code, so Copilot agent mode can turn audio and video into transcripts and work with them: search for a phrase, ask a question with timestamped sources, or export subtitles and text.

There is nothing to configure. The extension registers the server at `https://pepys.co/api/mcp`, and VS Code asks you to sign in with your Pepys account the first time a tool runs. Transcription needs a free Pepys account and uses credits; see [pricing](https://pepys.co/pricing).

## Use it

1. Install the extension.
2. Open Copilot Chat and switch to agent mode.
3. Ask something like "Transcribe https://example.com/interview.mp3 with speaker labels and export it as SRT", then approve the sign-in when VS Code asks.

You can see and manage the server under **MCP: List Servers** in the Command Palette.

## What Copilot can do with it

| Tool | What it does |
|---|---|
| `transcribe` | Starts a transcription from an uploaded file or a link: a media file, YouTube or social clip, Apple Podcasts or Spotify episode, RSS feed, or a Google Drive, OneDrive, SharePoint or Dropbox share link. Options include speaker labels, summary, chapters and translation. |
| `upload_file` | Uploads local media for `transcribe`. |
| `transcribe_podcast_feed` | Transcribes a whole podcast feed or its latest episodes. Needs an account that has bought credits. |
| `get_transcription` | Returns a transcript with timestamped segments. |
| `list_transcriptions` | Lists your recent transcriptions. |
| `list_podcast_episodes` | Lists episodes from an RSS feed or Apple Podcasts show. |
| `search_transcript` | Finds a phrase and returns the matching timestamped segments. |
| `ask_transcription` | Answers a question about a transcript, with timestamps and excerpts as sources. |
| `export_transcript` | Exports SRT, VTT, TXT, Markdown or JSON. |
| `get_credit_balance` | Shows your remaining credits. |

None of the tools delete anything. Recordings you send are processed under the [Pepys privacy policy](https://pepys.co/privacy).

## Requirements

VS Code 1.101 or later with GitHub Copilot.

## Issues

Report bugs at https://github.com/ankurmans/pepys-mcp/issues or email contact@pepys.co.

Pepys Transcribe is the transcription product from Pepys, a company building software for voice-native work.

## License

MIT
