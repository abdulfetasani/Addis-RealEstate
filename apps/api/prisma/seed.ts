import {
  ListingType,
  PrismaClient,
  PropertyCategory,
  PropertyStatus,
  UserRole,
  VerificationStatus,
} from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding Addis-RealEstate database...');

  const demoPasswordHash = await bcrypt.hash('DemoPass123!', 10);

  // 1. Seed Demo Users (Admin, Seller, Buyer)
  const admin = await prisma.user.upsert({
    where: { email: 'admin@addisrealestate.test' },
    update: {},
    create: {
      email: 'admin@addisrealestate.test',
      passwordHash: demoPasswordHash,
      fullName: 'Abebe Tadesse (Admin)',
      phone: '+251911000001',
      role: UserRole.ADMIN,
    },
  });

  const seller = await prisma.user.upsert({
    where: { email: 'seller@addisrealestate.test' },
    update: {},
    create: {
      email: 'seller@addisrealestate.test',
      passwordHash: demoPasswordHash,
      fullName: 'Selamawit Bekele (Seller)',
      phone: '+251911000002',
      role: UserRole.SELLER,
    },
  });

  await prisma.sellerProfile.upsert({
    where: { userId: seller.id },
    update: {},
    create: {
      userId: seller.id,
      agencyName: 'Addis Prime Homes',
      licenseNumber: 'AA-RE-2026-0042',
      bio: 'Trusted residential and commercial real estate agency in Addis Ababa.',
      verificationStatus: VerificationStatus.VERIFIED,
      verifiedAt: new Date(),
    },
  });

  const buyer = await prisma.user.upsert({
    where: { email: 'buyer@addisrealestate.test' },
    update: {},
    create: {
      email: 'buyer@addisrealestate.test',
      passwordHash: demoPasswordHash,
      fullName: 'Dawit Girma (Buyer)',
      phone: '+251911000003',
      role: UserRole.BUYER,
    },
  });

  // 2. Seed Amenities
  const amenityNames = [
    'Parking',
    '24/7 Security',
    'Backup Generator',
    'Water Tank',
    'Wi-Fi',
    'Balcony',
    'Garden',
    'Elevator',
  ];

  const amenities: Record<string, string> = {};
  for (const name of amenityNames) {
    const record = await prisma.amenity.upsert({
      where: { name },
      update: {},
      create: { name },
    });
    amenities[name] = record.id;
  }

  // 3. Seed 5 Sample Addis Ababa Listings
  const listings = [
    {
      slug: 'modern-3br-apartment-bole-medhanialem',
      title: 'Modern 3-Bedroom Apartment in Bole Medhanialem',
      description:
        'Bright 3-bedroom apartment with elevator access, backup generator, and underground parking near Bole Medhanialem.',
      listingType: ListingType.SALE,
      category: PropertyCategory.APARTMENT,
      status: PropertyStatus.PUBLISHED,
      price: '14500000.00',
      currency: 'ETB',
      bedrooms: 3,
      bathrooms: 2,
      areaSqm: 165,
      yearBuilt: 2024,
      addressLine: 'Cameroon Street, Bole Sub-City',
      city: 'Addis Ababa',
      region: 'Addis Ababa',
      country: 'Ethiopia',
      latitude: 8.9974,
      longitude: 38.7868,
      amenities: ['Parking', '24/7 Security', 'Backup Generator', 'Elevator', 'Balcony'],
    },
    {
      slug: 'executive-villa-old-airport',
      title: 'Spacious 5-Bedroom Executive Villa in Old Airport',
      description:
        'Gated compound villa with lush private garden, staff quarters, backup power, and large water reserve.',
      listingType: ListingType.RENT,
      category: PropertyCategory.VILLA,
      status: PropertyStatus.PUBLISHED,
      price: '280000.00',
      currency: 'ETB',
      bedrooms: 5,
      bathrooms: 4,
      areaSqm: 480,
      yearBuilt: 2021,
      addressLine: 'Old Airport Road, Lideta/Nifas Silk',
      city: 'Addis Ababa',
      region: 'Addis Ababa',
      country: 'Ethiopia',
      latitude: 8.9936,
      longitude: 38.7322,
      amenities: ['Parking', '24/7 Security', 'Backup Generator', 'Water Tank', 'Garden'],
    },
    {
      slug: 'furnished-2br-apartment-kazanchis',
      title: 'Furnished 2-Bedroom Apartment in Kazanchis',
      description:
        'Walkable to ECA and UN offices. High-speed internet ready, 24/7 security, and modern kitchen.',
      listingType: ListingType.RENT,
      category: PropertyCategory.APARTMENT,
      status: PropertyStatus.PUBLISHED,
      price: '95000.00',
      currency: 'ETB',
      bedrooms: 2,
      bathrooms: 2,
      areaSqm: 120,
      yearBuilt: 2023,
      addressLine: 'Kazanchis Business District',
      city: 'Addis Ababa',
      region: 'Addis Ababa',
      country: 'Ethiopia',
      latitude: 9.0177,
      longitude: 38.7654,
      amenities: ['24/7 Security', 'Backup Generator', 'Wi-Fi', 'Elevator'],
    },
    {
      slug: 'family-house-cmc-michael',
      title: '4-Bedroom Family House near CMC Michael',
      description:
        'Quiet residential neighborhood with easy access to the light rail, private parking for 2 cars, and rooftop terrace.',
      listingType: ListingType.SALE,
      category: PropertyCategory.HOUSE,
      status: PropertyStatus.PUBLISHED,
      price: '21000000.00',
      currency: 'ETB',
      bedrooms: 4,
      bathrooms: 3,
      areaSqm: 250,
      yearBuilt: 2022,
      addressLine: 'CMC Michael Residential Area',
      city: 'Addis Ababa',
      region: 'Addis Ababa',
      country: 'Ethiopia',
      latitude: 9.0205,
      longitude: 38.8473,
      amenities: ['Parking', 'Water Tank', 'Balcony', 'Garden'],
    },
    {
      slug: 'commercial-office-floor-bole-atlas',
      title: 'Prime Commercial Office Floor in Bole Atlas',
      description:
        'Open-plan commercial space ideal for tech teams, clinics, or NGOs with dedicated parking and standby generator.',
      listingType: ListingType.RENT,
      category: PropertyCategory.COMMERCIAL,
      status: PropertyStatus.PUBLISHED,
      price: '175000.00',
      currency: 'ETB',
      bedrooms: null,
      bathrooms: 2,
      areaSqm: 210,
      yearBuilt: 2024,
      addressLine: 'Cape Verde Street, Bole Atlas',
      city: 'Addis Ababa',
      region: 'Addis Ababa',
      country: 'Ethiopia',
      latitude: 9.0052,
      longitude: 38.7795,
      amenities: ['Parking', '24/7 Security', 'Backup Generator', 'Elevator', 'Wi-Fi'],
    },
  ];

  for (const item of listings) {
    const { amenities: itemAmenities, ...propertyData } = item;
    const property = await prisma.property.upsert({
      where: { slug: item.slug },
      update: {},
      create: {
        ...propertyData,
        sellerId: seller.id,
        reviewedById: admin.id,
        publishedAt: new Date(),
      },
    });

    for (const amenityName of itemAmenities) {
      const amenityId = amenities[amenityName];
      if (!amenityId) continue;
      await prisma.propertyAmenity.upsert({
        where: {
          propertyId_amenityId: {
            propertyId: property.id,
            amenityId,
          },
        },
        update: {},
        create: {
          propertyId: property.id,
          amenityId,
        },
      });
    }
  }

  console.log(
    `Seeded Admin (${admin.email}), Seller (${seller.email}), Buyer (${buyer.email}), and 5 listings.`,
  );
}

main()
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
