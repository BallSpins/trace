import { Text } from 'react-native-paper'
import { StyleSheet, View } from 'react-native'

import fonts from '../styles/fonts'

export default function Greet({ title }) {
    const getDateString = () => {
        const date = new Date()
        const day = date.getDate()
        const monthNames = [
            "January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"
        ]
        const month = monthNames[date.getMonth()]
        const year = date.getFullYear()

        return `${day} ${month} ${year}`
    }

    return (
        <View>
            <Text style={[styles.text, styles.large, fonts.boldText]}>{title}</Text>
            <Text style={[styles.text, styles.medium, fonts.boldText]}>{getDateString()}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    text: {
  	  	color: '#112D4E',
  	},
  	large: {
  	  	fontSize: 32,
  	},
  	medium: {
        fontSize: 18,
  	},
})