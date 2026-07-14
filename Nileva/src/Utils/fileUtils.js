/*
|--------------------------------------------------------------------------
| File Types
|--------------------------------------------------------------------------
*/

export const FILE_TYPES = {
    IMAGE: [
        "image/jpeg",
        "image/png",
        "image/webp",
        "image/gif"
    ],

    PDF: [
        "application/pdf"
    ],

    CSV: [
        "text/csv",
        "application/vnd.ms-excel"
    ],

    EXCEL: [
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "application/vnd.ms-excel"
    ],

    WORD: [
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ]
};

/*
|--------------------------------------------------------------------------
| Format File Size
|--------------------------------------------------------------------------
*/

export const formatFileSize = (bytes = 0) => {

    if (bytes === 0) {

        return "0 Bytes";

    }

    const sizes = [

        "Bytes",

        "KB",

        "MB",

        "GB",

        "TB"

    ];

    const index = Math.floor(

        Math.log(bytes) /

        Math.log(1024)

    );

    return `${(

        bytes /

        Math.pow(1024, index)

    ).toFixed(2)} ${sizes[index]}`;

};

/*
|--------------------------------------------------------------------------
| Validate Type
|--------------------------------------------------------------------------
*/

export const isValidFileType = (

    file,

    allowedTypes = []

) => {

    if (!file) {

        return false;

    }

    return allowedTypes.includes(file.type);

};

/*
|--------------------------------------------------------------------------
| Validate Size
|--------------------------------------------------------------------------
*/

export const isValidFileSize = (

    file,

    maxSizeMB = 10

) => {

    if (!file) {

        return false;

    }

    return (

        file.size <=

        maxSizeMB *

        1024 *

        1024

    );

};

/*
|--------------------------------------------------------------------------
| Validate File
|--------------------------------------------------------------------------
*/

export const validateFile = (

    file,

    {

        allowedTypes = [],

        maxSizeMB = 10

    } = {}

) => {

    const validType =

        isValidFileType(

            file,

            allowedTypes

        );

    const validSize =

        isValidFileSize(

            file,

            maxSizeMB

        );

    return {

        valid: validType && validSize,

        validType,

        validSize

    };

};

/*
|--------------------------------------------------------------------------
| File Extension
|--------------------------------------------------------------------------
*/

export const getFileExtension = (

    filename = ""

) =>

    filename

        .split(".")

        .pop()

        .toLowerCase();

/*
|--------------------------------------------------------------------------
| File Name
|--------------------------------------------------------------------------
*/

export const getFileName = (

    path = ""

) =>

    path

        .split("/")

        .pop();

/*
|--------------------------------------------------------------------------
| MIME Category
|--------------------------------------------------------------------------
*/

export const getMimeCategory = (

    mime = ""

) => {

    if (mime.startsWith("image/")) {

        return "image";

    }

    if (mime.startsWith("video/")) {

        return "video";

    }

    if (mime.startsWith("audio/")) {

        return "audio";

    }

    if (mime === "application/pdf") {

        return "pdf";

    }

    return "document";

};

/*
|--------------------------------------------------------------------------
| Download File
|--------------------------------------------------------------------------
*/

export const downloadFile = (

    url,

    filename = "download"

) => {

    const link =

        document.createElement("a");

    link.href = url;

    link.download = filename;

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

};

/*
|--------------------------------------------------------------------------
| Summary
|--------------------------------------------------------------------------
*/

export const buildFileSummary = (

    files = []

) => {

    return {

        totalFiles:

            files.length,

        totalSize:

            files.reduce(

                (sum, file) =>

                    sum +

                    (file.size || 0),

                0

            ),

        formattedSize:

            formatFileSize(

                files.reduce(

                    (sum, file) =>

                        sum +

                        (file.size || 0),

                    0

                )

            )

    };

};