import { Service } from "typedi";
import http2 from 'node:http2';
import { readFileSync } from "fs";

@Service()
export class NotificationService {
    private certKeyPath = "./private.key.pem";
    private certPath = "./public.crt.pem";
    private applicationBundleID = "ro.archidigital.bearalertios";
    // private pushServerEndpoint = "https://api.push.apple.com"; // TODO:
    private pushSandboxServerEndpoint = "https://api.sandbox.push.apple.com";

    private targetDeviceAPNSToken = "";

    // A simple function to deliver iOS push notifications
    // This will return a payload with the following
    //      - Status: the HTTP status result 
    //      - apns-is: the ID of the transaction as sent back from Apple
    private async sendiOSNotification(apnsToken: string, alertTitle: string, alertBody: string, result: (data: any) => void) {
        try {
            // Set up the endpoints
            const host = this.pushSandboxServerEndpoint;
            const devicePath = `/3/device/${apnsToken}`;

            // Define the main payload we're sending to Apple
            const body = {
                aps: {
                    alert: {
                        title: alertTitle,
                        body: alertBody,
                    },
                },
            };

            // Connect to Apple, defining our private and public keys for access.
            const client = http2.connect(host, {
                key: readFileSync(this.certKeyPath),
                cert: readFileSync(this.certPath),
            });
            client.on("error", (err) => console.error(err));

            // Set up the headers for the main request
            const headers = {
                ":method": "POST",
                "apns-topic": this.applicationBundleID,
                ":scheme": "https",
                ":path": devicePath,
            };
            const request = client.request(headers);
            request.on("response", (headers, flags) => {
                const responseHeaders = JSON.stringify(headers);
                result(responseHeaders);
            });
            request.setEncoding("utf8");

            // Push
            request.write(JSON.stringify(body));
            request.end();
        } catch (e) {
            console.log(`Something went wrong: ${e}`);
        }
    }


    public async send() {
        await this.sendiOSNotification(
            this.targetDeviceAPNSToken,
            "New",
            "Test body",
            async (data) => {
                console.log(`APNS response: ${data}`);
            }
        );
    }
}