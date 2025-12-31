"use client";

import { useState } from "react";
import Client from "../core/Client";
import Button from "./Button";
import Input from "./Input";

type FormProps = {
  handleBackAction: () => void;
  handleEditAction: (client: Client) => void;
  handleCreateAction: (name: string, age: number) => void;
  client?: Client;
};

export default function Form({
  handleCreateAction,
  handleEditAction,
  handleBackAction,
  client,
}: FormProps) {
  const [name, setName] = useState<string>(client?.name ?? "");
  const [age, setAge] = useState<number>(client?.age ?? 0);

  return (
    <div>
      {client?.id != null && (
        <Input id="id" label="ID" value={client.id} type="text" readonly />
      )}
      <Input
        id="name"
        label="Name"
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <Input
        id="age"
        label="Age"
        type="number"
        value={age}
        onChange={(event) => setAge(Number(event.target.value))}
      />
      <div className="mt-4 flex gap-2">
        <Button
          color="blue"
          onClick={
            client?.id
              ? () => handleEditAction(new Client(client.id, name, age))
              : () => handleCreateAction(name, age)
          }
        >
          {client?.id ? "Update" : "Create"}
        </Button>
        <Button color="gray" onClick={handleBackAction}>
          {"Back"}
        </Button>
      </div>
    </div>
  );
}
