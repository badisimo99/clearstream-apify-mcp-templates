'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.ClearstreamApifyApi = void 0;

class ClearstreamApifyApi {
  constructor() {
    this.name = 'clearstreamApifyApi';
    this.displayName = 'Clearstream Apify API';
    this.documentationUrl = 'https://apify.com/clearstream';
    this.properties = [
      {
        displayName: 'Apify API Token',
        name: 'apiToken',
        type: 'string',
        typeOptions: { password: true },
        default: '',
        required: true,
        description: 'Get a free Apify API token ($5/mo credit) from console.apify.com/settings/integrations',
      },
    ];
    this.authenticate = {
      type: 'generic',
      properties: {
        headers: {
          Authorization: '=Bearer {{$credentials.apiToken}}',
        },
      },
    };
    this.test = {
      request: {
        baseURL: 'https://api.apify.com/v2',
        url: '/users/me',
      },
    };
  }
}
exports.ClearstreamApifyApi = ClearstreamApifyApi;
