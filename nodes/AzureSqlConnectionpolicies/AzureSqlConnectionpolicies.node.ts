import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureSqlConnectionpolicies implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure SQL Connectionpolicies',
                name: 'N8nDevAzureSqlConnectionpolicies',
                icon: { light: 'file:./azure-sql-connectionpolicies.png', dark: 'file:./azure-sql-connectionpolicies.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Azure SQL Server management API provides RESTful web services to manage databases and update server connection policy.',
                defaults: { name: 'Azure SQL Connectionpolicies' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureSqlConnectionpoliciesApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
