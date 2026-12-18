export default {
    "organizationId": "",
    "key": "",
    "host": "",
    "sources": [
        {
            "array": "files",
            "object": {
                "name": "index.html",
                "path": "/docs/plugins",
                "pathname": "/docs/plugins/index.html",
                "src": "{{./docs/index.html}}",
                "host": [
                    "*"
                ],
                "directory": "plugins",
                "content-type": "{{content-type}}",
                "public": "true"
            }
        }
    ]
};