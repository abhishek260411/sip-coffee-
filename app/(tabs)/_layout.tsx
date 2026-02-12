import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { Tabs } from 'expo-router';
import { LayoutAnimation, Platform, StyleSheet, Text, TouchableOpacity, UIManager, View } from 'react-native';
import { Colors } from '../../constants/Colors';

if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const TAB_ICONS: Record<string, any> = {
  home: 'home',
  cart: 'bag',
  favorites: 'heart',
  profile: 'person',
};

const CustomTabBar = ({ state, descriptors, navigation }: any) => {
  return (
    <View style={styles.tabBarContainer}>
      <BlurView intensity={30} style={StyleSheet.absoluteFill} tint="dark" />
      <View style={styles.tabBarContent}>
        {state.routes.map((route: any, index: number) => {
          const { options } = descriptors[route.key];
          const isFocused = state.index === index;

          const onPress = () => {
            LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          const iconName = TAB_ICONS[route.name] || 'help-circle';
          const label = options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
              ? options.title
              : route.name;

          return (
            <TouchableOpacity
              key={index}
              onPress={onPress}
              style={[
                styles.tabItem,
                isFocused ? styles.tabItemFocused : styles.tabItemInactive
              ]}
              activeOpacity={0.8}
            >
              <View style={[styles.iconContainer, isFocused ? styles.iconContainerFocused : styles.iconContainerInactive]}>
                <Ionicons
                  name={iconName}
                  size={24}
                  color={isFocused ? Colors.white : Colors.gray}
                />
              </View>
              {isFocused && (
                <Text style={styles.tabLabel} numberOfLines={1}>
                  {label.charAt(0).toUpperCase() + label.slice(1)}
                </Text>
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

export default function TabLayout() {
  return (
    <Tabs
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen name="home" options={{ title: 'Home' }} />
      <Tabs.Screen name="cart" options={{ title: 'Cart' }} />
      <Tabs.Screen name="favorites" options={{ title: 'Favorites' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBarContainer: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    height: 70, // Increased height for better pill spacing
    borderRadius: 35,
    overflow: 'hidden',
    backgroundColor: '#1E1E1E', // Fallback for BlurView
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
  },
  tabBarContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    height: '100%',
  },
  tabItem: {
    height: 50,
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  tabItemInactive: {
    width: 50, // Circle when inactive
    backgroundColor: 'transparent', // Or '#2C2C2C'
  },
  tabItemFocused: {
    flex: 1,
    paddingRight: 15,
    marginLeft: 5,
    marginRight: 5,
    backgroundColor: Colors.primary,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainerInactive: {
    backgroundColor: 'transparent', // '#333'
  },
  iconContainerFocused: {
    backgroundColor: 'transparent',
  },
  tabLabel: {
    color: Colors.white,
    marginLeft: 5, // Reduced margin since pill is tight
    fontWeight: '600',
    fontSize: 14,
  },
});
