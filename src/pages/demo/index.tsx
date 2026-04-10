import { View, Text, ScrollView } from '@tarojs/components';
import { useLoad } from '@tarojs/taro';
import './index.scss';

export default function Demo() {
  useLoad(() => {
    console.log('Demo page loaded.');
  });

  return (
    <ScrollView className="min-h-screen bg-gray-100 p-4">
      <View className="mb-4">
        <Text className="text-3xl font-bold text-gray-800">TailwindCSS Demo</Text>
        <Text className="text-sm text-gray-500 mt-2">测试 TailwindCSS 在微信小程序中是否正常工作</Text>
      </View>

      <View className="section mb-4 p-4 bg-white rounded-lg shadow">
        <Text className="section-title text-lg font-bold text-blue-600 mb-3">1. 颜色测试</Text>
        <View className="flex flex-wrap gap-2">
          <View className="w-16 h-16 bg-red-500 flex items-center justify-center rounded">
            <Text className="text-white text-xs">red-500</Text>
          </View>
          <View className="w-16 h-16 bg-orange-500 flex items-center justify-center rounded">
            <Text className="text-white text-xs">orange</Text>
          </View>
          <View className="w-16 h-16 bg-yellow-500 flex items-center justify-center rounded">
            <Text className="text-white text-xs">yellow</Text>
          </View>
          <View className="w-16 h-16 bg-green-500 flex items-center justify-center rounded">
            <Text className="text-white text-xs">green</Text>
          </View>
          <View className="w-16 h-16 bg-blue-500 flex items-center justify-center rounded">
            <Text className="text-white text-xs">blue</Text>
          </View>
          <View className="w-16 h-16 bg-indigo-500 flex items-center justify-center rounded">
            <Text className="text-white text-xs">indigo</Text>
          </View>
          <View className="w-16 h-16 bg-purple-500 flex items-center justify-center rounded">
            <Text className="text-white text-xs">purple</Text>
          </View>
          <View className="w-16 h-16 bg-pink-500 flex items-center justify-center rounded">
            <Text className="text-white text-xs">pink</Text>
          </View>
        </View>
      </View>

      <View className="section mb-4 p-4 bg-white rounded-lg shadow">
        <Text className="section-title text-lg font-bold text-blue-600 mb-3">2. 文字颜色</Text>
        <View className="space-y-2">
          <Text className="text-red-500 text-xl">红色文字 text-red-500</Text>
          <Text className="text-green-500 text-xl">绿色文字 text-green-500</Text>
          <Text className="text-blue-500 text-xl">蓝色文字 text-blue-500</Text>
          <Text className="text-gray-500 text-xl">灰色文字 text-gray-500</Text>
        </View>
      </View>

      <View className="section mb-4 p-4 bg-white rounded-lg shadow">
        <Text className="section-title text-lg font-bold text-blue-600 mb-3">3. 布局 (Flex)</Text>
        <View className="flex justify-between items-center bg-gray-50 p-3 rounded">
          <View className="w-20 h-12 bg-blue-500 rounded flex items-center justify-center">
            <Text className="text-white text-xs">左侧</Text>
          </View>
          <View className="w-20 h-12 bg-green-500 rounded flex items-center justify-center">
            <Text className="text-white text-xs">居中</Text>
          </View>
          <View className="w-20 h-12 bg-red-500 rounded flex items-center justify-center">
            <Text className="text-white text-xs">右侧</Text>
          </View>
        </View>
        <Text className="text-xs text-gray-400 mt-2">justify-between + items-center</Text>
      </View>

      <View className="section mb-4 p-4 bg-white rounded-lg shadow">
        <Text className="section-title text-lg font-bold text-blue-600 mb-3">4. 间距 (Spacing)</Text>
        <View className="bg-blue-100 p-2 rounded mb-2">
          <Text className="text-blue-800 text-sm">p-2 (padding 16rpx)</Text>
        </View>
        <View className="bg-green-100 p-4 rounded mb-2">
          <Text className="text-green-800 text-sm">p-4 (padding 32rpx)</Text>
        </View>
        <View className="bg-red-100 p-6 rounded">
          <Text className="text-red-800 text-sm">p-6 (padding 48rpx)</Text>
        </View>
      </View>

      <View className="section mb-4 p-4 bg-white rounded-lg shadow">
        <Text className="section-title text-lg font-bold text-blue-600 mb-3">5. 字体大小</Text>
        <View className="space-y-2">
          <Text className="text-xs">text-xs (24rpx)</Text>
          <Text className="text-sm">text-sm (28rpx)</Text>
          <Text className="text-base">text-base (32rpx)</Text>
          <Text className="text-lg">text-lg (36rpx)</Text>
          <Text className="text-xl">text-xl (40rpx)</Text>
          <Text className="text-2xl">text-2xl (48rpx)</Text>
          <Text className="text-3xl">text-3xl (56rpx)</Text>
        </View>
      </View>

      <View className="section mb-4 p-4 bg-white rounded-lg shadow">
        <Text className="section-title text-lg font-bold text-blue-600 mb-3">6. 字体粗细</Text>
        <View className="space-y-2">
          <Text className="font-light text-lg">font-light (300)</Text>
          <Text className="font-normal text-lg">font-normal (400)</Text>
          <Text className="font-medium text-lg">font-medium (500)</Text>
          <Text className="font-semibold text-lg">font-semibold (600)</Text>
          <Text className="font-bold text-lg">font-bold (700)</Text>
        </View>
      </View>

      <View className="section mb-4 p-4 bg-white rounded-lg shadow">
        <Text className="section-title text-lg font-bold text-blue-600 mb-3">7. 任意值语法</Text>
        <Text className="text-[30px] text-purple-600 font-bold">text-[30px] (自定义字号)</Text>
        <Text className="text-[#ff6b6b] text-xl mt-2">text-[#ff6b6b] (自定义颜色)</Text>
        <View className="mt-2 w-[200px] h-[50px] bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center">
          <Text className="text-white text-sm">w-[200px] h-[50px]</Text>
        </View>
      </View>

      <View className="section mb-4 p-4 bg-white rounded-lg shadow">
        <Text className="section-title text-lg font-bold text-blue-600 mb-3">8. rem → rpx 转换</Text>
        <Text className="text-gray-600 text-sm mb-2">以下类名会自动将 rem 转换为 rpx (基准 32rpx):</Text>
        <View className="bg-yellow-50 p-3 rounded">
          <Text className="text-sm">text-base (32rpx) = 1rem</Text>
          <Text className="text-sm">text-2xl (48rpx) = 1.5rem</Text>
          <Text className="text-sm">p-4 (32rpx) = 1rem</Text>
          <Text className="text-sm">mt-4 (32rpx) = 1rem</Text>
        </View>
      </View>

      <View className="section mb-4 p-4 bg-white rounded-lg shadow">
        <Text className="section-title text-lg font-bold text-blue-600 mb-3">9. 圆角和阴影</Text>
        <View className="flex gap-3 flex-wrap">
          <View className="w-16 h-16 bg-indigo-500 rounded-none flex items-center justify-center">
            <Text className="text-white text-xs">rounded-none</Text>
          </View>
          <View className="w-16 h-16 bg-indigo-500 rounded flex items-center justify-center">
            <Text className="text-white text-xs">rounded</Text>
          </View>
          <View className="w-16 h-16 bg-indigo-500 rounded-lg flex items-center justify-center">
            <Text className="text-white text-xs">rounded-lg</Text>
          </View>
          <View className="w-16 h-16 bg-indigo-500 rounded-full flex items-center justify-center">
            <Text className="text-white text-xs">rounded-full</Text>
          </View>
        </View>
        <View className="mt-3 flex gap-3 flex-wrap">
          <View className="w-20 h-12 bg-white shadow-sm flex items-center justify-center rounded">
            <Text className="text-xs text-gray-600">shadow-sm</Text>
          </View>
          <View className="w-20 h-12 bg-white shadow-md flex items-center justify-center rounded">
            <Text className="text-xs text-gray-600">shadow-md</Text>
          </View>
          <View className="w-20 h-12 bg-white shadow-lg flex items-center justify-center rounded">
            <Text className="text-xs text-gray-600">shadow-lg</Text>
          </View>
        </View>
      </View>

      <View className="section mb-4 p-4 bg-white rounded-lg shadow">
        <Text className="section-title text-lg font-bold text-blue-600 mb-3">10. 边框和背景</Text>
        <View className="flex gap-3 flex-wrap">
          <View className="w-16 h-16 bg-white border-2 border-red-500 flex items-center justify-center rounded">
            <Text className="text-xs text-red-500">border</Text>
          </View>
          <View className="w-16 h-16 bg-yellow-400 border-4 border-orange-500 flex items-center justify-center rounded">
            <Text className="text-xs text-orange-900">border-4</Text>
          </View>
          <View className="w-16 h-16 bg-gradient-to-r from-pink-500 to-rose-500 flex items-center justify-center rounded">
            <Text className="text-xs text-white">gradient</Text>
          </View>
        </View>
      </View>

      <View className="h-8" />
    </ScrollView>
  );
}