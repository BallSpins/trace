import { StyleSheet, View, Image, Pressable, ToastAndroid } from 'react-native'
import { Text } from 'react-native-paper'

import fonts from '../../styles/fonts'
import { Link, useRouter } from 'expo-router'

export default function Profile() {
    const router = useRouter()
    const handleLogout = () => {
        // TODO: tambahkan logout logic disini
        ToastAndroid.show('Logged out successfully', ToastAndroid.SHORT)

        router.push('/(auth)/login')
    }

    return (
        <View style={styles.wrapper}>
            <View style={styles.container}>
                <Text style={[fonts.mediumText, styles.title]}>Profile</Text>

                <Image style={styles.profileImage} source={require('../../assets/images/profile.jpg')}  />

                <Text style={[fonts.boldText, styles.id]}>#ID123JYhawd</Text>
                <Text style={[fonts.boldText, styles.id]}>johnpork.365@yahoo.com</Text>
                <Text style={[fonts.boldText, styles.name]}>John</Text>
            </View>

            <Pressable onPress={handleLogout}>
                <Text style={[fonts.boldText, styles.logout]}>Logout</Text>
            </Pressable>
        </View>
    )
}

const styles = StyleSheet.create({
    wrapper: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 32
    }, 
    container: {
        marginTop: 10,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 16
    },
    title: {
        fontSize: 22,
    },
    profileImage: {
        width: 120,
        height: 120,
        borderRadius: 100,
    },
    id: {
        fontSize: 16
    },
    name: {
        fontSize: 16,
        color: '#555555'
    },
    logout: {
        color: '#DC3545'
    }
})