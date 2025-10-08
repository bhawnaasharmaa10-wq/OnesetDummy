import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Alert,
    TouchableWithoutFeedback,
    Keyboard,
    Image,
    TouchableOpacity
} from 'react-native';
import { CommonInput } from '../Common/CommonInput';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppImages } from '../res/index';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { AppleAuthProvider, getAuth, signInWithCredential } from '@react-native-firebase/auth';
import appleAuth from '@invertase/react-native-apple-authentication';
import { AppleButton } from '@invertase/react-native-apple-authentication';
import { useNavigation } from '@react-navigation/native';


export function Login() {
    const navigation = useNavigation();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = () => {
        //Alert.alert('login done !')
        if (!email || !password) {
            Alert.alert("Missing Fields", "Please enter both email and password.");
            return;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            Alert.alert("Invalid Email", "Please enter a valid email address.");
            return;
        }
        if (email === 'test@gmail.com' && password === '123456') {
            Alert.alert("Login Successful", "You have logged in successfully.");
            navigation.navigate('Home');
        } else {
            Alert.alert("Login Failed", "Invalid email or password.");
        }
    };

    const onGoogleButtonPress = async () => {
        //Alert.alert('login done !')
        try {
            await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
            const signInResult = await GoogleSignin.signIn();

            let idToken = signInResult.idToken || signInResult.data?.idToken;

            if (!idToken) {
                throw new Error('No ID token found');
            }

            const googleCredential = GoogleAuthProvider.credential(idToken);
            await signInWithCredential(getAuth(), googleCredential);

            Alert.alert("Success", "Signed in with Google!");
        } catch (error) {
            Alert.alert("Google Sign-In Error", error.message);
        }
    };

    const handleAppleSignIn = async () => {
        try {
            const appleAuthRequestResponse = await appleAuth.performRequest({
                requestedOperation: appleAuth.Operation.LOGIN,
                requestedScopes: [appleAuth.Scope.FULL_NAME, appleAuth.Scope.EMAIL],
            });
            //         const { fullName, email, user } = appleAuthRequestResponse;
            //         const firstName = fullName?.givenName || '';
            //         const lastName = fullName?.familyName || '';

            //         const userInfo = `
            // User ID: ${user}
            // Name: ${firstName} ${lastName}
            // Email: ${email || 'Not Provided'}
            //         `;
            Alert.alert('Apple Sign-In Success', appleAuthRequestResponse);
        } catch (error) {
            Alert.alert('Oops !', error.message);
            console.log('Apple Sign-In Error', error);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                <View style={styles.innerContainer}>
                    <Text style={styles.title}>Login</Text>

                    <View style={styles.inputBox}>
                        <Text style={styles.label}>Email</Text>
                        <CommonInput
                            value={email}
                            onChangeText={setEmail}
                            Placeholder="Enter your Email"
                            style={styles.input}
                            keyboardType="email-address"
                            autoCapitalize="none"
                        />

                        <Text style={styles.label}>Password</Text>
                        <CommonInput
                            value={password}
                            onChangeText={setPassword}
                            Placeholder="Enter your Password"
                            style={styles.input}
                            keyboardType="default"
                            secureTextEntry
                        />
                    </View>

                    <View style={styles.socialBox}>
                        <TouchableOpacity onPress={onGoogleButtonPress} style={styles.socialButton}>
                            <Image style={styles.socialIcon} source={AppImages.Google} />
                        </TouchableOpacity>
                        <AppleButton
                            buttonStyle={AppleButton.Style.WHITE}
                            buttonType={AppleButton.Type.SIGN_IN}
                            style={{ width: 160, height: 45 }}
                            onPress={() => {
                                handleAppleSignIn()
                            }}
                        />

                        <TouchableOpacity style={styles.socialButton}>
                            <Image style={styles.socialIcon} source={AppImages.Facebook} />
                        </TouchableOpacity>
                    </View>

                    <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
                        <Text style={styles.loginButtonText}>Login</Text>
                    </TouchableOpacity>
                </View>
            </TouchableWithoutFeedback>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    innerContainer: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 30,
    },
    title: {
        color: 'grey',
        fontSize: 28,
        fontFamily: 'Times New Roman',
        textAlign: 'center',
        marginBottom: 40,
    },
    inputBox: {
        marginBottom: 30,
    },
    label: {
        fontSize: 16,
        marginBottom: 6,
        color: '#444',
        fontFamily: 'Times New Roman',
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        fontFamily: 'Times New Roman',
        borderRadius: 5,
        padding: 10,
        marginBottom: 20,
    },
    socialBox: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 20,
        marginBottom: 40,
        paddingHorizontal: 20,
    },
    socialButton: {
        padding: 10,
        borderRadius: 6,
    },
    socialIcon: {
        width: 30,
        height: 30,
    },
    loginButton: {
        backgroundColor: '#4682B4',
        paddingVertical: 14,
        borderRadius: 8,
        alignItems: 'center',
    },
    loginButtonText: {
        color: '#fff',
        fontSize: 16,
        fontFamily: 'Times New Roman',
    },
});
