import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureSqlConnectionpoliciesApi implements ICredentialType {
        name = 'N8nDevAzureSqlConnectionpoliciesApi';

        displayName = 'Azure SQL Connectionpolicies API';

        icon: Icon = { light: 'file:../nodes/AzureSqlConnectionpolicies/azure-sql-connectionpolicies.png', dark: 'file:../nodes/AzureSqlConnectionpolicies/azure-sql-connectionpolicies.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure SQL Connectionpolicies API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
