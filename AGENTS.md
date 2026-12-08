# Agent instructions


## Storage and simulator cleanup

- Before simulator automation, identify whether the simulator is dedicated to the task or is a persistent/shared device. When finished, close the app and shut down the simulator with `xcrun simctl shutdown <UDID>`. Delete a simulator created specifically for the task with `xcrun simctl delete <UDID>` so its data under `~/Library/Developer/CoreSimulator/Devices` is reclaimed. Do not manually remove files from `CoreSimulator/Devices`, and do not delete a pre-existing shared simulator; shut it down and leave its data intact.
- Before and after Fastlane, builds, or other work that can create large temporary files, inspect available disk space and the sizes of relevant project outputs and shared caches, including CocoaPods and Yarn. Remove task-generated temporary artifacts when they are no longer needed, and avoid retaining duplicate builds, archives, logs, or screenshots without a project need.
- CocoaPods and Yarn caches are shared across projects. Do not clear them wholesale as routine cleanup; use targeted, supported cleanup for artifacts known to be safe to regenerate, and note significant cache growth or cleanup in the task report.

## Scope of changes

- Do not add anything the user did not explicitly ask for. This includes `Co-Authored-By` or any other attribution lines in commit messages and pull requests: commit messages contain only the description of the change. If something extra seems useful, ask first.
