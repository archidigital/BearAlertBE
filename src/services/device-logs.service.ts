import { Service } from "typedi";
import { DeviceLogDto } from "../business/DTO/logs/device-log.dto";
import { Subject } from "rxjs";

export interface IDeviceLogsService {
    receiveLog(userUid: string, log: DeviceLogDto): Promise<boolean>;
}

@Service()
export class DeviceLogsService implements IDeviceLogsService {

    private _devicesLogStream: Map<string, Subject<DeviceLogDto>> = new Map();

    public async receiveLog(userUid: string, log: DeviceLogDto): Promise<boolean> {
        if (!this._devicesLogStream.has(userUid)) {
            const subject = new Subject<DeviceLogDto>();
            this._devicesLogStream.set(userUid, subject);
        }

        this._devicesLogStream.get(userUid)!.next(log);

        return true;
    }
}