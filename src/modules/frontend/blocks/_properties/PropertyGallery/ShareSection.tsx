import React from 'react'
import { VStack, Text, Flex } from '@chakra-ui/react'
import Link from 'next/link'
import Image from '@/modules/frontend/_components/Image'

const ShareSection: React.FC<any> = ({ socmeds }) => {
  return (
    <VStack spacing={5} marginTop="80px" alignItems="center">
      <Text color="#333333" fontSize="16px" fontWeight="500" letterSpacing="0.8px">
        SHARE THIS PROPERTY
      </Text>
      <Flex gap="16px">
        {socmeds.map((socmed: any, index: number) => (
          <Link key={index} href={socmed.value}>
            <Image
              src={socmed.icon?.url}
              alt={socmed.icon?.alt || ''}
              width={24}
              height={24}
              style={{ filter: 'invert(1)' }}
            />
          </Link>
        ))}
      </Flex>
    </VStack>
  )
}

export default ShareSection
