import { CognitoUserPool } from 'amazon-cognito-identity-js';

const poolData = {
  UserPoolId: 'us-east-1_XXXXXX', // Replace with your User Pool ID
  ClientId: 'XXXXXXXXXXXXXXXXXX', // Replace with your App Client ID
};

export default new CognitoUserPool(poolData);
