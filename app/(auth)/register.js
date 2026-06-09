import { useState } from 'react';
import { useRouter } from 'expo-router';
import { StyleSheet, ToastAndroid } from 'react-native';
import { Card, Button, TextInput, Text } from 'react-native-paper';

import { Auth } from '../../layout';
import fonts from '../../styles/fonts';

export default function Register() {
    const router = useRouter()

    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [rePassword, setRePassword] = useState('')

    const onUsernameChange = (val) => setUsername(val)
    const onEmailChange = (val) => setEmail(val)
    const onPasswordChange = (val) => setPassword(val)
    const onRePasswordChange = (val) => setRePassword(val)

    const showToast = (msg) => ToastAndroid.show(msg, ToastAndroid.LONG)

    const register = () => {
        if (!username || !email || !password || !rePassword) return showToast('Please fill all the fields')
        if (password !== rePassword) return showToast('Password does not match')
        if (password.length < 8) return showToast('Password must be at least 8 characters long')

        let re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

        if (!re.test(email)) return showToast('Please enter a valid email')

        // TODO: tambahkan auth logic disini

        showToast('Registered successfully')
        router.push('/(auth)/login')
    }

    const login = () => router.push('/(auth)/login')

    return (
        <Auth>
            <Card style={styles.card}>
                <Card.Title title="Register" titleStyle={[fonts.boldText, styles.cardTitle]} />
                <Card.Content>
                    <TextInput style={fonts.regularText} label="Username" onChangeText={onUsernameChange} mode='outlined' />
                    <TextInput style={fonts.regularText} label="Email" onChangeText={onEmailChange} mode='outlined' />
                    <TextInput style={fonts.regularText} label="Password" onChangeText={onPasswordChange} mode='outlined' secureTextEntry />
                    <TextInput style={[fonts.regularText, styles.spacing]} label="Re-enter Password" onChangeText={onRePasswordChange} mode='outlined' secureTextEntry />
                    <Button buttonColor='#4CAF50' mode="contained" onPress={register}>
                        <Text style={[fonts.boldText, styles.button]}>Register</Text>
                    </Button>
                    <Button onPress={login}>
                        <Text style={[fonts.mediumText, {color: '#000'}]}>Login</Text>
                    </Button>
                </Card.Content>
            </Card>
        </Auth>
    );
}

const styles = StyleSheet.create({
    card: {
        marginHorizontal: 32,
        padding: 16,
    },
    cardTitle: {
        fontSize: 32,
        textAlign: 'center',
    },
    spacing: {
        marginBottom: 12,
    },
    button: {
        color: '#fff',
        borderRadius: 10
    }
})