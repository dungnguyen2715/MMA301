
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";

import { useAuthStore } from "../src/store/auth.store";
import { Redirect } from "expo-router";

export default function Index() {
  const { token, restore } = useAuthStore();

  const [ready, setReady] = useState(false);

  useEffect(() => {
    const init = async () => {
      await restore();
      setReady(true);
    };

    init();
  }, []);

  if (!ready) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ActivityIndicator />
      </View>
    );
  }

  if (token) {
    return <Redirect href="/(tabs)/home" />;
  }

  return <Redirect href="/(auth)/login" />;
}
