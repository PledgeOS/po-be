import { PrismaClient, UserRole, UserStatus, CollateralStatus, LoanOfferStatus, LoanStatus, PaymentStatus, PaymentType } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const operator = await prisma.user.upsert({
    where: { email: 'operator@pledgeos.local' },
    update: {},
    create: {
      email: 'operator@pledgeos.local',
      firstName: 'Olivia',
      lastName: 'Operator',
      role: UserRole.OPERATOR,
      status: UserStatus.ACTIVE,
    },
  });

  const customer = await prisma.user.upsert({
    where: { email: 'customer@pledgeos.local' },
    update: {},
    create: {
      email: 'customer@pledgeos.local',
      firstName: 'Casey',
      lastName: 'Customer',
      role: UserRole.CUSTOMER,
      status: UserStatus.ACTIVE,
    },
  });

  const collateral = await prisma.collateral.create({
    data: {
      ownerId: customer.id,
      title: 'MacBook Pro 14"',
      description: 'Laptop used as collateral for local development seed data.',
      category: 'electronics',
      estimatedValue: '1200.00',
      currency: 'USD',
      status: CollateralStatus.APPRAISED,
    },
  });

  const offer = await prisma.loanOffer.create({
    data: {
      collateralId: collateral.id,
      customerId: customer.id,
      principalAmount: '800.00',
      interestRateBps: 1200,
      feeAmount: '20.00',
      currency: 'USD',
      termDays: 30,
      status: LoanOfferStatus.ACCEPTED,
    },
  });

  const loan = await prisma.loan.create({
    data: {
      offerId: offer.id,
      borrowerId: customer.id,
      principalAmount: '800.00',
      outstandingAmount: '500.00',
      interestRateBps: 1200,
      currency: 'USD',
      status: LoanStatus.ACTIVE,
      dueAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30),
    },
  });

  await prisma.payment.create({
    data: {
      loanId: loan.id,
      type: PaymentType.REPAYMENT,
      status: PaymentStatus.COMPLETED,
      amount: '300.00',
      currency: 'USD',
      reference: 'seed-payment-1',
    },
  });

  console.log({ operator: operator.email, customer: customer.email, loan: loan.id });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
