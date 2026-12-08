Java.perform(function () {
    var RootDetector = Java.use("com.mobilesec.lab.RootDetector");

    RootDetector.isDeviceRooted.implementation = function () {
        console.log("[root-bypass] isDeviceRooted() -> false");
        return false;
    };
});
