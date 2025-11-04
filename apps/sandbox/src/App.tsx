import { Button, Text } from "@repo/ui-core";

export function App() {
  return (
    <div className="container">
      <div className="flex flex-col gap-2">
        <Text variant="h1">Hello Sandbox (60px)</Text>
        <Text variant="h2">Hello Sandbox (48px)</Text>
        <Text variant="h3">Hello Sandbox (36px)</Text>
        <Text variant="h4">Hello Sandbox (32px)</Text>
        <Text variant="h5">Hello Sandbox (28px)</Text>
        <Text variant="title-lg">Hello Sandbox (24px)</Text>
        <Text variant="title-md">Hello Sandbox (22px)</Text>
        <Text variant="title-sm">Hello Sandbox (20px)</Text>
        <Text variant="title-xs">Hello Sandbox (18px)</Text>
        <Text variant="body-lg">Hello Sandbox (16px)</Text>
        <Text variant="body-md">Hello Sandbox (14px)</Text>
        <Text variant="body-sm">Hello Sandbox (12px)</Text>
        <Text variant="caption" colorScheme="primary">
          Hello Sandbox (10px)
        </Text>
      </div>
      {/* <Button>Click me</Button> */}
    </div>
  );
}
