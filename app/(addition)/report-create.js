import React, { useState } from "react"
import Report from "../../layout/report"
import { TextInput, Text, Menu, Button } from "react-native-paper"
import { StyleSheet, View } from "react-native"

export default function ReportCreate() {
  const priorityEnum = {
    LOW: "Low",
    MEDIUM: "Medium",
    HIGH: "High",
  }

  const [task, setTask] = useState({
    title: "",
    description: "",
    assignedTo: "",
    dueDate: "",
    priority: priorityEnum.MEDIUM,
    status: "pending",
  })

  const [priorityMenuVisible, setPriorityMenuVisible] = useState(false)

  const updateTask = (field, value) => {
    setTask((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSubmit = () => {
    console.log("Task Created:", task)
    // TODO: kirim ke backend pakai fetch/axios
  }

  return (
    <Report headlineText="Create Task">
      <View style={styles.wrapper}>
        <TextInput
            label="Title"
            value={task.title}
            onChangeText={(val) => updateTask("title", val)}
            mode="outlined"
        />

        <TextInput
            label="Description"
            value={task.description}
            onChangeText={(val) => updateTask("description", val)}
            mode="outlined"
            multiline
        />

        <TextInput
            label="Assigned To (User ID)"
            value={task.assignedTo}
            onChangeText={(val) => updateTask("assignedTo", val)}
            mode="outlined"
        />

        <TextInput
            label="Due Date (YYYY-MM-DD)"
            value={task.dueDate}
            onChangeText={(val) => updateTask("dueDate", val)}
            mode="outlined"
        />

        {/* Priority Menu */}
        <Menu
            visible={priorityMenuVisible}
            onDismiss={() => setPriorityMenuVisible(false)}
            anchor={
            <TextInput
                label="Priority"
                value={task.priority}
                editable={false}
                right={
                    <TextInput.Icon
                        icon="menu-down"
                        onPress={() => setTimeout(() => setPriorityMenuVisible(!priorityMenuVisible), 0)}
                    />
                }
                mode="outlined"
            />
          }
        >
          <Menu.Item
                onPress={() => {
                    updateTask("priority", priorityEnum.LOW)
                    setPriorityMenuVisible(false)
                }}
                title="Low"
          />
          <Menu.Item
                onPress={() => {
                    updateTask("priority", priorityEnum.MEDIUM)
                    setPriorityMenuVisible(false)
                }}
                title="Medium"
          />
          <Menu.Item
                onPress={() => {
                    updateTask("priority", priorityEnum.HIGH)
                    setPriorityMenuVisible(false)
                }}
                title="High"
          />
        </Menu>

        <Button
            mode="contained"
            onPress={handleSubmit}
            style={{ marginTop: 16 }}
        >
            Create Task
        </Button>
      </View>
    </Report>
  )
}

const styles = StyleSheet.create({
  wrapper: {
    marginVertical: 8,
    gap: 16,
    alignSelf: "stretch",
  },
})
