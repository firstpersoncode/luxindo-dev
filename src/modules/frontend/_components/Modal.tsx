import {
  Modal as CKModal,
  Flex,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalOverlay,
  Text,
} from '@chakra-ui/react'

interface SizeExampleProps {
  isOpen: boolean
  onClose: () => void
  size: string
  children: React.ReactNode
}

export default function Modal({ isOpen, onClose, size, children }: SizeExampleProps) {
  return (
    <CKModal onClose={onClose} size={size} isOpen={isOpen}>
      <ModalOverlay />

      <ModalContent backgroundColor="rgba(0,0,0,0.25)" backdropFilter="blur(10px)">
        {children}
      </ModalContent>
      <Flex
        onClick={onClose}
        zIndex={2000}
        position="fixed"
        top={0}
        left={0}
        right={0}
        padding="18px"
        bg="rgba(0,0,0,0.25)"
        alignItems="center"
        justifyContent="flex-end"
      >
        <Text color="white" textTransform="uppercase">
          Close
        </Text>
        <ModalCloseButton position="static" color="white" />
      </Flex>
    </CKModal>
  )
}
