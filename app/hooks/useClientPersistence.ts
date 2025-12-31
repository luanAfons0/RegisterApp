import { useEffect } from "react";
import Client from "../core/Client";
import useLocalStorage from "./useLocalStorage";

type ClientPersistenceObj = {
  clients: Array<Client>;
  lastId: number;
};

function useClientPersistence() {
  const { currentValues, getValues, setValues, loading } =
    useLocalStorage<ClientPersistenceObj>("clients");

  const initPersistence = () => {
    setValues({
      clients: [],
      lastId: 1,
    });
  };

  useEffect(() => {
    if (loading) return;

    if (!currentValues || Object.values(currentValues).length == 0) {
      initPersistence();
      getValues();
    }
  }, [currentValues, loading]);

  const createClient = ({ name, age }: { name: string; age: number }) => {
    if (!currentValues?.lastId || !currentValues.clients) return;

    const newClient = new Client(currentValues.lastId, name, age);

    setValues({
      lastId: currentValues.lastId + 1,
      clients: [...currentValues.clients, newClient],
    });
  };

  const deleteClient = (clientId: number) => {
    if (!currentValues?.lastId || !currentValues.clients) return;

    setValues({
      ...currentValues,
      clients: currentValues.clients.filter((client) => client.id != clientId),
    });
  };

  const updateClient = (newClientInfos: Client) => {
    if (!currentValues?.lastId || !currentValues.clients) return;

    setValues({
      ...currentValues,
      clients: currentValues.clients.map((client) => {
        if (client.id == newClientInfos.id) {
          return {
            ...client,
            age: newClientInfos.age,
            name: newClientInfos.name,
          };
        }

        return client;
      }),
    });
  };

  return {
    clients: currentValues?.clients,
    createClient,
    deleteClient,
    updateClient,
  };
}

export default useClientPersistence;
