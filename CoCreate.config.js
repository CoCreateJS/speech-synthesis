module.exports = {
    "organizationId": "",
    "key": "",
    "host": "",
    "sources": [
        {
            "array": "files",
            "object": {
                "name": "index.html",
                "path": "/docs/speech-synthesis",
                "pathname": "/docs/speech-synthesis/index.html",
                "src": "{{./docs/index.html}}",
                "host": [
                    "*"
                ],
                "directory": "speech-synthesis",
                "content-type": "{{content-type}}",
                "public": "true"
            }
        }
    ]
};