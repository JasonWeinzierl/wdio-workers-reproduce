# wdio-workers-reproduce

Restore packages:

```sh
yarn install
```

To run this, you need:

- Two Android devices.
  - You need to know the UDID of each device.
- An app installed on each device.
  - You need to know the package name and activity name of the app.

Then run the following:

```sh
APP_PACKAGE=(package name) APP_ACTIVITY=(activity name) UDID_1=(udid of the 1st device) UDID_2=(udid of the 2nd device) yarn wdio
```
