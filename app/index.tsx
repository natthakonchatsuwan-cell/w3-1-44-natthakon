import { View, Text,Button } from 'react-native'
import React from 'react'
import { router, useRouter } from 'expo-router'
import { Route } from 'expo-router/build/Route'

export default function App() {

    const roter = useRouter()

  return (
    <View>
      <Text>index</Text>
      <Button title='หน้าคำนวณพืนที่สี่เหลี่ยมจัตุรัตส' onPress={() => router.navigate("/Cal")}/>
    </View>
  )
}