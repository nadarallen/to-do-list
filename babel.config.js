module.exports = function (api) {
    api.cache(true);
    return {
        presets: ['babel-preset-expo'],
        plugins: [
            // 'react-native-reanimated/plugin', // expo-router/babel usually handles reanimated, but if issues persist, uncomment this. 
            // For SDK 50+, the preset handles a lot.
        ],
    };
};
