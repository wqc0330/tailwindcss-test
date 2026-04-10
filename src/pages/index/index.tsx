import { View, Text } from '@tarojs/components'
import { useLoad } from '@tarojs/taro'
import './index.scss'

export default function Index () {
  useLoad(() => {
    console.log('Page loaded.')
  })

  return (
    <View className='index bg-blue-500 p-4'>
      <Text className='text-red-500 text-[50px] font-bold'>Hello TailwindCSS!</Text>
      <View className='mt-4 flex items-center justify-center'>
        <Text className='text-white text-2xl'>Welcome to WeApp</Text>
      </View>
    </View>
  )
}