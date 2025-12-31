import Client from "../core/Client";
import { EditIcon, TrashIcon } from "./Icons";

type TableProps = {
  clients: Array<Client> | undefined;
  editClient: (client: Client) => void;
  deleteClient: (client: Client) => void;
};

export default function Table({
  clients = [],
  deleteClient,
  editClient,
}: TableProps) {
  return (
    <table className="w-full rounded-xl overflow-hidden">
      <thead className="bg-linear-to-r from-purple-500 to-purple-800 text-gray-100">
        <tr>
          <th className="text-left p-4">ID:</th>
          <th className="text-left p-4">Name:</th>
          <th className="text-left p-4">Age:</th>
          <th className="p-4">Actions:</th>
        </tr>
      </thead>
      <tbody>
        {clients.map((client, index: number) => (
          <tr
            key={client.id}
            className={`${index % 2 == 0 ? "bg-purple-200" : "bg-purple-100"}`}
          >
            <td className="text-left p-4">{client.id}</td>
            <td className="text-left p-4">{client.name}</td>
            <td className="text-left p-4">{client.age}</td>
            <td className="flex justify-center">
              <button
                onClick={() => editClient(client)}
                className={`
                    flex justify-center items-center text-green-600
                    rounded-full hover:bg-purple-50 p-2 m-1`}
              >
                {EditIcon()}
              </button>
              <button
                onClick={() => deleteClient(client)}
                className={`
                    flex justify-center items-center text-red-600
                    rounded-full hover:bg-purple-50 p-2 m-1`}
              >
                {TrashIcon()}
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
