import { GetObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { Request } from "express";
import { Options } from "multer";
import multerS3 from "multer-s3";
import { Service } from "typedi";
import fs from "fs";
import { AWS_CONFIG } from "../application/config/environment";

export interface IS3StorageProvider {
    getFileUrl(path: string, expiresInSeconds?: number): Promise<string>;
}

@Service()
export class S3StorageProvider implements IS3StorageProvider {
    private static S3Client = new S3Client({
        region: "eu-north-1",
        credentials: {
            accessKeyId: AWS_CONFIG.keyId,
            secretAccessKey: AWS_CONFIG.secretKey
        }
    });

    private static S3BucketName = "bucket-bear-alert";

    public static s3Storage = multerS3({
        s3: S3StorageProvider.S3Client,
        bucket: S3StorageProvider.S3BucketName,
        contentType: multerS3.AUTO_CONTENT_TYPE,
        metadata: (req: Request, file, cb) => {
            cb(null, { fieldName: file.fieldname });
        },
        key: (req: Request, file, cb) => {
            cb(null, `bear-image-source/${req.params.bearUid}/${file.originalname}`);
        }
    })


    public static imageFileUploadOptions(): Options {
        return {
            limits: {
                fileSize: 1024 * 1024 * 5
            },
            storage: this.s3Storage,
            fileFilter(req, file, cb): void {
                if (!file.originalname.match(/\.(png|jpg|jpeg)$/)) {
                    return cb(new Error("Invalid file for parsing (.PNG or .JPG or .JPEG required)"));
                }
                return cb(null, true);
            },
        };
    }

    public async getFileUrl(path: string, expiresInSeconds = 60 * 5): Promise<string> {
        const command = new GetObjectCommand({ Bucket: S3StorageProvider.S3BucketName, Key: path });
        return await getSignedUrl(S3StorageProvider.S3Client, command, {
            expiresIn: expiresInSeconds
        });
    }
}