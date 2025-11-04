import AsyncStorage from '@react-native-async-storage/async-storage';

export const debugAuthState = async () => {
  try {
    const authData = await AsyncStorage.multiGet([
      'userId',
      'userName',
      'userEmail', 
      'userLastName',
      'userRole',
      'userIsVerified',
      'accessToken',
      'refreshToken'
    ]);

    const authState = authData.reduce((acc, [key, value]) => {
      acc[key] = value;
      return acc;
    }, {} as Record<string, string | null>);

    console.log('=== AUTH DEBUG STATE ===');
    console.log('User ID:', authState.userId);
    console.log('User Name:', authState.userName);
    console.log('User Email:', authState.userEmail);
    console.log('User Role:', authState.userRole);
    console.log('Is Verified:', authState.userIsVerified);
    console.log('Has Access Token:', !!authState.accessToken);
    console.log('Has Refresh Token:', !!authState.refreshToken);
    
    if (authState.accessToken) {
      console.log('Access Token (first 30 chars):', authState.accessToken.substring(0, 30) + '...');
      
      // Intentar decodificar el JWT para ver la expiración
      try {
        const tokenPayload = JSON.parse(atob(authState.accessToken.split('.')[1]));
        console.log('Token Payload:', tokenPayload);
        console.log('Token Expires At:', new Date(tokenPayload.exp * 1000));
        console.log('Token Is Expired:', Date.now() > tokenPayload.exp * 1000);
      } catch (decodeError) {
        console.log('Could not decode token:', decodeError);
      }
    }
    
    console.log('========================');
    
    return authState;
  } catch (error) {
    console.error('Error debugging auth state:', error);
    return null;
  }
};

export const clearAuthState = async () => {
  try {
    await AsyncStorage.multiRemove([
      'userId',
      'userName',
      'userEmail',
      'userLastName', 
      'userRole',
      'userIsVerified',
      'accessToken',
      'refreshToken'
    ]);
    console.log('Auth state cleared');
  } catch (error) {
    console.error('Error clearing auth state:', error);
  }
};