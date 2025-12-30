import React from "react";
import { Portal, Dialog, Button, Paragraph, useTheme, IconButton } from "react-native-paper";

type Props = {
  visible: boolean;
  onDismiss: () => void;
  title?: string;
  message?: string;
};

export const NotificationModal = ({
  visible,
  onDismiss,
  title = "Notification",
  message = "",
}: Props) => {
  const theme = useTheme();

  return (
    <Portal>
      <Dialog
        visible={visible}
        onDismiss={onDismiss}
        style={{ borderRadius: 16, backgroundColor: "#fff" }}
      >
        <Dialog.Title style={{ color: theme.colors.primary, fontWeight: "bold" }}>
          {title} (Demo)
        </Dialog.Title>

        <Dialog.Content style={{ flexDirection: "row", alignItems: "center" }}>
          <IconButton
            icon="information"
            size={28}
            iconColor={theme.colors.primary}
            style={{ margin: 0 }}
          />
          <Paragraph style={{ flex: 1, fontSize: 16, lineHeight: 22 }}>{message}</Paragraph>
        </Dialog.Content>

        <Dialog.Actions>
          <Button
            onPress={onDismiss}
            mode="contained"
            buttonColor={theme.colors.primary}
            textColor="#fff"
            style={{ borderRadius: 10, marginRight: 8, paddingHorizontal: 12 }}
            contentStyle={{ paddingVertical: 6 }}
          >
            OK
          </Button>
        </Dialog.Actions>
      </Dialog>
    </Portal>
  );
};
