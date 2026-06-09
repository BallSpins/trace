import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import Report from '../../layout/report'
import { useLocalSearchParams } from 'expo-router'
import fonts from '../../styles/fonts'

export default function ReportView() {
    const params = useLocalSearchParams()
    // TODO: coba ganti dengan langsung fetch dengan id dibanding dengan seperti ini
    const data = params.data ? JSON.parse(params.data) : {}

    return (
        <Report headlineText="Task">
            <View style={styles.templateData}>
                <Text>Task ID: {data.information.id}</Text>
                <Text>Checker ID: {data.information.checker}</Text>
                <Text>Location: {data.information.location}</Text>
                <Text>Date & Time: {data.information.datetime}</Text>
                <Text>Status: {data.information.status || 'Pending'}</Text> 
            </View>

            <View style={styles.templateData}>
                <Text style={[fonts.boldText]}>Summary</Text>
                <Text>Total Items Checked: {data.summary.total}</Text>
                <Text>Matched: {data.summary.matched}</Text>
                <Text>Discrepancies: {data.summary.discrepancy}</Text>
            </View>

            {data.information.notes && (
                <View style={styles.templateData}>
                    <Text style={[fonts.boldText]}>Notes</Text>
                    <Text>{data.information.notes}</Text>
                </View>
            )}
        </Report>
    )
}

const styles = StyleSheet.create({
    templateData: {
        marginVertical: 12,
        alignSelf: 'stretch',
        borderBottomColor: '#555555',
        gap: 4,
        borderBottomColor: '#ddd',
        borderBottomWidth: 1,
        paddingBottom: 8,
    }
})