import { useState } from 'react'; 
import { useRouter } from 'expo-router';
import { StyleSheet, ToastAndroid } from 'react-native';
import { Card, Button, TextInput, Text } from 'react-native-paper';

import { Auth } from '../../layout';
import fonts from '../../styles/fonts';

export default function Login() {
  	const router = useRouter()

  	const [email, setEmail] = useState('')
  	const [password, setPassword] = useState('')

  	const onEmailChange = (val) => setEmail(val)
  	const onPasswordChange = (val) => setPassword(val)

  	const showToast = (msg) => ToastAndroid.show(msg, ToastAndroid.LONG)

  	const submit = () => {
  	  	if (!email || !password) return showToast('Please fill all the fields')

  	  	let re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

  	  	if (!re.test(email)) return showToast('Please enter a valid email')
		if (email !== 'vostok@vostok.org')  return showToast('Email is not found')
		if (password !== 'vostok')  return showToast('Password is wrong')

  	  	// TODO: tambahkan auth logic disini

  	  	showToast('Logged in successfully')
  	  	router.replace('/(tabs)/home')
  	  	console.log(email, password)
  	}

	const register = () => router.push('/(auth)/register')

  	return (
  	  <Auth>
  	    <Card style={styles.card}>
  	      	<Card.Title title="Login" titleStyle={[fonts.boldText, styles.cardTitle]} />
  	      	<Card.Content>
  	      	  	<TextInput style={fonts.regularText} label="Email" onChangeText={onEmailChange} mode='outlined' />
  	      	  	<TextInput style={[fonts.regularText, styles.spacing]} label="Password" onChangeText={onPasswordChange} mode='outlined' secureTextEntry />
  	      	  	<Button buttonColor='#4CAF50' mode="contained" onPress={submit}>
  	      	  	  	<Text style={[fonts.boldText, {color: '#fff'}]}>Login</Text>
  	      	  	</Button>
  	      	  	<Button onPress={register}>
  	      	  	  	<Text style={[fonts.mediumText, {color: '#000'}]}>Register</Text>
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
  	}
})