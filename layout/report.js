import { ScrollView, StyleSheet, View } from "react-native"
import { Text } from "react-native-paper"
import fonts from "../styles/fonts"

export default function Report({ children, headlineText }) {
    return (
        <ScrollView>
            <View style={styles.container}>
                <Text style={[fonts.mediumText, styles.headline]}>{headlineText}</Text>
                {children}

            </View>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    container: {
        marginVertical: 16,
        marginHorizontal: 28,
        padding: 14,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 8,
        backgroundColor: '#fff',
        borderRadius: 16,
    },
    headline: {
        fontSize: 24,
        marginVertical: 12,
    }, 
})