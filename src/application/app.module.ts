import express, { Application } from "express";
import { useContainer, useExpressServer } from "routing-controllers";
import Container from "typedi";
import { ENVIRONMENT, PORT } from "./config/environment";
import { DatabaseModule } from "../database/database.module";

import { CustomErrorHandler } from "../api/exceptions/CustomErrorHandler";
import { BearService } from "../services/bear.service";
import { BearController } from "../api/controllers/bear.controller";
import { UserController } from "../api/controllers/user.controller";
import { UserService } from "../services/user.service";
import { DeviceLogsService } from "../services/device-logs.service";
import { WebhookController } from "../api/controllers/webhook.controller";
import { AuthController } from "../api/controllers/auth.controller";
import { S3StorageProvider } from "../providers/s3storage.provider";

export class AppModule {
    private _app: Application;

    constructor() {
        this._app = express();
    }

    private initializeMiddlewares(): void {
        // test backend project
        this.app.get("/", (req, res) => {
            res.send("Up and running");
        });

        this._app.use(express.json({ limit: "5mb" }));
        this._app.use(express.urlencoded({ extended: false }));

        // session
        this._app.set("trust proxy", 1);
    }

    private async initializeDatabase(): Promise<void> {
        if (ENVIRONMENT === "test") return; // Database configured in TestModule

        try {
            const dbModule = new DatabaseModule(DatabaseModule.OPTIONS);
            await dbModule.initializeDataSource();
            console.log(">> connected to main db");
        } catch (e) {
            console.log("ERROR connecting to main db", JSON.stringify(e));
        }
    }

    private injectDependencies(): void {
        useContainer(Container);

        //** providers */
        Container.set("s3storageProvider", Container.get(S3StorageProvider));

        //** services */
        Container.set("bearService", Container.get(BearService));
        Container.set("userService", Container.get(UserService));
        Container.set("deviceLogsService", Container.get(DeviceLogsService));

        //** controllers */
        useExpressServer(this._app, {
            routePrefix: "/api/v1",
            controllers: [
                AuthController, BearController, UserController, WebhookController
            ],
            defaultErrorHandler: false,
            middlewares: [CustomErrorHandler],
        });
    }

    public get app(): Application {
        return this._app;
    }

    public async bootstrapApplication(): Promise<void> {
        await this.initializeDatabase();
        this.initializeMiddlewares();
        this.injectDependencies();
    }

    public listen(): void {
        this._app.listen(PORT, () => {
            console.log(`[server]: Server is running at http://localhost:${PORT} (${new Date().toLocaleString()})`);
        });
    }
}
