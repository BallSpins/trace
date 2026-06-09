import React, { useEffect, useState } from 'react'
import { View, StyleSheet, Image, Alert } from 'react-native'
import { TextInput, Menu, Button, Text } from 'react-native-paper'
import * as ImagePicker from 'expo-image-picker'
import Report from '../../layout/report'

export default function ReportAssigned() {
    const typeEnum = {
        INCREASE: 'increase',
        DECREASE: 'decrease',
    }

    // contoh task info dari backend (nanti bisa dari props / fetch API)
    // TODO: coba fetch API disini
    const taskInfo = {
        id: "T12345",
        title: "Stock Check - Warehouse A",
        description: "Cek kondisi barang masuk & keluar",
        assignedBy: "Owner01",
        dueDate: "2025-09-30",
        status: "pending",
    }

    const [items, setItems] = useState([
        { itemID: '', type: typeEnum.INCREASE, quantity: 0, reason: '', photo: null }
    ])
    const [visibleIndex, setVisibleIndex] = useState(null)

    const addItem = () => {
        setItems(prev => [
        ...prev,
        { itemID: '', type: typeEnum.INCREASE, quantity: 0, reason: '', photo: null }
        ])
    }

    const updateItem = (index, field, value) => {
        setItems(prev => {
            const updated = [...prev]
            updated[index][field] = value
            return updated
        })
    }

    useEffect(() => {
        (async () => {
            const { status } = await ImagePicker.requestCameraPermissionsAsync()
            console.log(status)
            if (status !== 'granted') {
                Alert.alert('Permission Denied', 'Kamera perlu izin untuk mengambil foto')
            }
        })()
    }, [])

    const pickImage = async (index) => {
        const result = await ImagePicker.launchCameraAsync({
            mediaTypes: 'images',
            allowsEditing: true,
            aspect: [4, 3],
            quality: 0.8,
        })
    
        if (!result.canceled) {
            updateItem(index, 'photo', result.assets[0].uri)
        }
    }

  const submitTask = () => {
        try {
            console.log('clicked')
            console.log(items)
            const submitted = {
                ...taskInfo,
                status: "done",   // ubah status setelah submit
                items
            }
            console.log("Submitting task:", submitted)
            // TODO: kirim ke API
            
        } catch (error) {
            console.log(error)
        }
  }

    return (
        <Report headlineText="Execute Task">
            <View style={styles.wrapper}>
              {/* Info Task */}
              <View style={styles.taskInfo}>
                <Text style={styles.infoTitle}>{taskInfo.title}</Text>
                <Text>{taskInfo.description}</Text>
                <Text>Assigned By: {taskInfo.assignedBy}</Text>
                <Text>Due Date: {taskInfo.dueDate}</Text>
                <Text>Status: {taskInfo.status}</Text>
              </View>

                {/* Item Form */}
                {items.map((item, index) => (
                    <View key={index} style={styles.itemBox}>
                        <TextInput
                            label="Item ID"
                            value={item.itemID}
                            onChangeText={(val) => updateItem(index, 'itemID', val)}
                            mode="outlined"
                        />

                        <Menu
                            visible={visibleIndex === index}
                            onDismiss={() => setVisibleIndex(null)}
                            anchor={
                                <TextInput
                                    label="Select Type"
                                    value={item.type}
                                    editable={false}
                                    right={
                                        <TextInput.Icon
                                            icon="menu-down"
                                            onPress={() => setTimeout(() => setVisibleIndex(index), 0)}
                                        />
                                    }
                                    mode="outlined"
                                />
                            }
                        >
                            <Menu.Item onPress={() => {
                                updateItem(index, 'type', typeEnum.INCREASE)
                                setVisibleIndex(null)
                            }} title="Increase" />

                            <Menu.Item onPress={() => {
                                updateItem(index, 'type', typeEnum.DECREASE)
                                setVisibleIndex(null)
                            }} title="Decrease" />
                        </Menu>
                      
                        <TextInput
                            label="Quantity"
                            value={item.quantity.toString()}
                            onChangeText={(val) => updateItem(index, 'quantity', parseInt(val) || 0)}
                            mode="outlined"
                            keyboardType="numeric"
                        />

                        <TextInput
                            label="Reason"
                            value={item.reason}
                            onChangeText={(val) => updateItem(index, 'reason', val)}
                            mode="outlined"
                        />

                        <Button mode="outlined" onPress={() => pickImage(index)}>
                            {item.photo ? "Change Photo" : "Upload Photo"}
                        </Button>
                      
                        {item.photo && (
                            <Image source={{ uri: item.photo }} style={styles.preview} resizeMode="cover" />
                        )}
                    </View>
                ))}

                <Button mode="contained" onPress={addItem} style={{ marginTop: 12 }}>
                    + Add Item
                </Button>
            
                <Button mode="contained" onPress={submitTask} style={{ marginTop: 12 }}>
                    Submit Task
                </Button>
            </View>
        </Report>
    )
}

const styles = StyleSheet.create({
  wrapper: {
    marginVertical: 8,
    gap: 16,
    alignSelf: 'stretch',
  },
  taskInfo: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 8,
    backgroundColor: '#f9f9f9',
    gap: 4,
  },
  infoTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 4,
  },
  itemBox: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    gap: 12,
  },
  preview: {
    width: '100%',
    height: 150,
    borderRadius: 8,
    marginTop: 8,
    resizeMode: 'cover'
  },
})
