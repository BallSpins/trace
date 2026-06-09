import { useRef, useEffect } from 'react';
import { StyleSheet, View, Animated, StatusBar } from 'react-native';
import { Text } from 'react-native-paper';
import { useRouter } from 'expo-router';

import fonts from '../styles/fonts';

const SplashScreen = ({navigation}) => {
    const fadeAnim1 = useRef(new Animated.Value(0)).current
    const fadeAnim2 = useRef(new Animated.Value(0)).current
    const fadeAnim3 = useRef(new Animated.Value(0)).current

    const router = useRouter()

    useEffect(() => {
        Animated.sequence([
        Animated.delay(1000),

        Animated.timing(fadeAnim1, {
                toValue: 1,
                duration: 750,
                useNativeDriver: true,
            }),
            Animated.delay(1000),

            Animated.timing(fadeAnim2, {
                toValue: 1,
                duration: 750,
                useNativeDriver: true,
            }),
            Animated.delay(1000),

            Animated.timing(fadeAnim3, {
                toValue: 1,
                duration: 750,
                useNativeDriver: true,
            }),
            Animated.delay(1000),
        ]).start(() => {
            const isLoggedIn = false

            if (isLoggedIn) {
                router.replace('/(tabs)/home')
            } else {
                router.replace('/(auth)/login')
            }
        })
    }, [fadeAnim1, fadeAnim2, fadeAnim3, navigation])

    return (
        <View style={styles.container}>
            <StatusBar barStyle='dark-content' backgroundColor='#fff' />

            <View style={[styles.colorLayer, { backgroundColor: '#fff' }]} />

            <Animated.View
              style={[
                styles.colorLayer,
                {
                  backgroundColor: '#000',
                  opacity: fadeAnim1
                }
              ]}
            />

            <Animated.View
              style={[
                styles.colorLayer,
                {
                  backgroundColor: '#1A4578',
                  opacity: fadeAnim2
                }
              ]}
            />

            <Animated.View
              style={{ opacity: fadeAnim3 }}
            >
              <Text style={[fonts.boldText, styles.logo]}>Trace</Text>
            </Animated.View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    colorLayer: {
        ...StyleSheet.absoluteFillObject,
    },
    logo: {
        fontSize: 40,
        color: '#fff',
    },
    btn: {
        backgroundColor: '#fff',
        padding: 12,
    }
})

export default SplashScreen