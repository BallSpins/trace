import { Ionicons, MaterialIcons } from '@expo/vector-icons';

import { View, Image, StyleSheet, StatusBar, Pressable } from 'react-native'
import { Text } from 'react-native-paper'

import fonts from '../styles/fonts';
import { useRouter } from 'expo-router';

export default function Header() {
    const router = useRouter()

    const handleProfile = () => router.push('/(addition)/profile')
    
    return (
        <View style={style.header}>
            <Text style={[fonts.boldText, style.text]}>Trace</Text>
        
            <View style={style.group}>
                <Ionicons name="notifications" size={24} color="#000" />

                <Pressable onPress={handleProfile}>
                    <Image style={style.img} source={require('../assets/images/profile.jpg')} />
                </Pressable>
            </View>
        </View>
    )
}

const style = StyleSheet.create({
    header: {
        paddingTop: StatusBar.currentHeight || 0, 
        paddingBottom: 8,
        paddingHorizontal: 24,
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: '#fff',
        alignItems: 'center',
        elevation: 4,
    },  
    group: {
        display: 'flex',
        flexDirection: 'row',
        gap: 16,
        alignItems: 'center'
    },
    img: {
        width: 40,
        height: 40,
        borderRadius: 100
    },
    text: {
        color: '#1A4578',
        fontSize: 24,
        width: 100
    }
})