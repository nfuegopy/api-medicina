import FacturacionRepository from "./facturacion.repository.js";
import UsuarioRepository from "../../seguridad/usuario/usuario.repository.js";
import { Factura, FacturaItem } from "./facturacion.model.js";

const FacturacionService = {
  createFactura: async (facturaData) => {
    const paciente = await UsuarioRepository.findById(facturaData.paciente_id);
    if (!paciente || paciente.rol !== "paciente")
      throw new Error("ID de paciente inválido.");

    const newId = await FacturacionRepository.createFactura(facturaData);
    return await FacturacionRepository.findFacturaById(newId);
  },

  addItemToFactura: async (itemData) => {
    await FacturacionRepository.addItemToFactura(itemData);
    // Después de añadir un item, recalculamos el total de la factura
    await FacturacionRepository.updateFacturaTotal(itemData.factura_id);
    return { message: "Ítem añadido a la factura exitosamente." };
  },

  getFacturaCompletaById: async (factura_id) => {
    const facturaDb = await FacturacionRepository.findFacturaById(factura_id);
    if (!facturaDb) return null;

    const itemsDb = await FacturacionRepository.findItemsByFacturaId(
      factura_id
    );
    const items = itemsDb.map(
      (i) =>
        new FacturaItem(
          i.id,
          i.descripcion,
          i.cantidad,
          i.precio_unitario,
          i.precio_total
        )
    );

    return new Factura(
      facturaDb.id,
      facturaDb.paciente_nombre,
      facturaDb.fecha_emision,
      facturaDb.fecha_vencimiento,
      facturaDb.monto_total,
      facturaDb.monto_pagado,
      facturaDb.estado,
      items
    );
  },
};

export default FacturacionService;
