"use client";

import { useState } from "react";
import Button from "./components/Button";
import Form from "./components/Form";
import Layout from "./components/Layout";
import Table from "./components/Table";
import Client from "./core/Client";
import useFormView from "./hooks/useFormView";
import useClientPersistence from "./hooks/useClientPersistence";

export default function Home() {
  const { changeFormToView, changeViewToForm, isStepForm, isStepView } =
    useFormView();

  const { clients, createClient, deleteClient, updateClient } =
    useClientPersistence();

  const [client, setClient] = useState<Client>(Client.getEmptyClient());

  const handleEditClient = (client: Client) => {
    setClient(client);
    changeViewToForm();
  };

  const handleDeleteClient = (clientToDelete: Client) => {
    if (clientToDelete.id) {
      deleteClient(clientToDelete.id);
    }
  };

  const handleAddClient = () => {
    setClient(Client.getEmptyClient());
    changeViewToForm();
  };

  return (
    <Layout title="Simple register app">
      <div className="flex justify-end">
        {isStepView && (
          <Button color="green" className="mb-4" onClick={handleAddClient}>
            Add client
          </Button>
        )}
      </div>
      {isStepForm && (
        <Form
          handleEditAction={(client) => {
            updateClient(client);
            changeFormToView();
          }}
          handleCreateAction={(name, age) => {
            createClient({ name, age });
            changeFormToView();
          }}
          handleBackAction={changeFormToView}
          client={client}
        />
      )}
      {isStepView && (
        <Table
          editClient={handleEditClient}
          deleteClient={handleDeleteClient}
          clients={clients}
        />
      )}
    </Layout>
  );
}
