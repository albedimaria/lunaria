import 'expo-router/entry';
import { registerWidgetTaskHandler } from 'react-native-android-widget';
import './src/services/background';
import { widgetTaskHandler } from './src/widget/task-handler';

registerWidgetTaskHandler(widgetTaskHandler);
