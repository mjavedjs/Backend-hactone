import { v2 as cloudinary } from 'cloudinary';

export const uploadToCloudinary = (file) => {
    return new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream(
            {
                resource_type: 'auto',
                folder: 'healthmate'
            },
            (error, result) => {
                if (error) reject(error);
                else resolve(result);
            }
        ).end(file.data);
    });
};