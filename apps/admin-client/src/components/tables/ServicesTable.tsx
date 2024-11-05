"use client";

import * as React from "react";

import type { Service } from "@/schemas/api/services";

import { useServices } from "@/hooks/useServices";

import { Button } from "@timeslotter/ui/buttons/Button";

// import { getLabelForServiceUnit } from "@/utils/serviceUtils";

// import { ManageServiceButton } from "../dialogs";
import { DataTable } from "@timeslotter/ui/tables/DataTable";
import { PlusIcon } from "lucide-react";

function createServiceRows(data: Service[]) {
  return data.map((service) => {
    const { id, name, unit, isPrimary } = service;
    return {
      id,
      name,
      // pricePerUnit: getLabelForServiceUnit(service),
      pricePerUnit: "0 €",
      isPrimary: isPrimary ? "Yes" : "No",
      //   actions: unit ? <ManageServiceButton serviceData={service} /> : <></>
      actions: unit ? (
        <Button href={`/admin/services/${id}/edit`}>Edit</Button>
      ) : (
        <></>
      ),
    };
  });
}

const ServiceTable = () => {
  const columns = ["Id", "Name", "Price/unit", "Is primary", "Actions"];

  //   const { services } = useServices();
  const { services } = {
    services: [
      {
        id: 1,
        name: "Service 1",
        unit: "hour",
        isPrimary: false,
      },
    ],
  };

  return (
    <DataTable
      name="serviceTable"
      columns={columns}
      rows={createServiceRows(services ?? [])}
      leftButtonSlot={
        <Button
          className="flex items-center justify-center space-x-1"
          href="/admin/services/create"
        >
          <PlusIcon />
          <span>Add service</span>
        </Button>
      }
    />
  );
};

export default ServiceTable;
