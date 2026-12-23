import { NextResponse } from "next/server";
import { CONFIG } from "../../lib/cloudConfig";

export async function POST(request: Request) {
  try {
    const data = await request.json();

    const peak = Math.max(...data.traffic);
    const r = CONFIG.rates;
    const hours = CONFIG.hoursPerMonth;

    const storage = data.storage * r.storage;
    const transfer = data.dataOut * r.dataTransfer;

    const vm = [
      r.small,
      r.medium,
      r.large
    ];

    const iaas = Math.min(
      ...vm.map(v =>
        Math.max(1, Math.ceil(peak / (v.capacity * 0.7))) *
        v.price * hours
      )
    );

    const paas =
      Math.max(1, Math.ceil(peak / (r.paas.capacity * 0.7))) *
      r.paas.price * hours;

    const costs = {
      onDemandIaaS: iaas + storage + transfer,
      reservedIaaS: iaas * (1 - r.reservedDiscount) + storage + transfer,
      paas: paas + storage + transfer,
      saas: data.users * r.saas,
      onPremise:
        r.onPremiseCost / r.onPremiseMonths +
        r.onPremiseMaintenance + storage + transfer
    };

    return NextResponse.json({
      success: true,
      costs,
      cheapest: Object.entries(costs).sort(
        (a, b) => a[1] - b[1]
      )[0][0]
    });

  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid workload data" },
      { status: 400 }
    );
  }
}